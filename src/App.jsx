
import { useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import "./App.css";

function getSavedRooms() {
  try {
    const saved = localStorage.getItem("hohosecret_rooms");
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

function generateRoomCode(rooms) {
  const characters = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "";

  do {
    const values = new Uint32Array(6);
    crypto.getRandomValues(values);

    code = Array.from(
      values,
      (value) => characters[value % characters.length]
    ).join("");
  } while (rooms.some((room) => room.code === code));

  return code;
}

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [modal, setModal] = useState("");
  const [roomName, setRoomName] = useState("");
  const [roomCode, setRoomCode] = useState("");
  const [createdRoom, setCreatedRoom] = useState(null);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  function createRoom() {
    const name = roomName.trim();

    if (name.length < 2) {
      setError("Название комнаты должно содержать минимум 2 символа.");
      return;
    }

    try {
      const rooms = getSavedRooms();

      const room = {
        id: crypto.randomUUID(),
        name,
        code: generateRoomCode(rooms),
        createdAt: new Date().toISOString(),
        maxParticipants: 65,
        participants: [],
        status: "waiting",
      };

      rooms.push(room);

      localStorage.setItem(
        "hohosecret_rooms",
        JSON.stringify(rooms)
      );

      setCreatedRoom(room);
      setError("");
    } catch (err) {
      console.error("Room creation error:", err);
      setError("Не удалось создать комнату. Попробуйте ещё раз.");
    }
  }

  function joinRoom() {
    const code = roomCode.trim().toUpperCase();

    if (!code) {
      setError("Введите код комнаты.");
      return;
    }

    const rooms = getSavedRooms();
    const room = rooms.find((item) => item.code === code);

    if (!room) {
      setError("Комната не найдена. Проверьте код.");
      return;
    }

    setCreatedRoom(room);
    setError("");
    setModal("joined");
  }

  async function copyCode() {
    if (!createdRoom) return;

    try {
      await navigator.clipboard.writeText(createdRoom.code);
      setCopied(true);
    } catch {
      setError("Не удалось скопировать код. Скопируйте его вручную.");
    }
  }

  function closeModal() {
    setModal("");
    setCreatedRoom(null);
    setError("");
    setRoomName("");
    setRoomCode("");
    setCopied(false);
  }

  return (
    <div className={`app ${darkMode ? "dark" : "light"}`}>
      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      <Home setModal={setModal} />

      {modal && (
        <div
          className="modal-overlay"
          onClick={closeModal}
        >
          <div
            className="modal"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="close-button"
              onClick={closeModal}
              aria-label="Закрыть"
            >
              ×
            </button>

            {modal === "create" && (
              <>
                {!createdRoom ? (
                  <>
                    <h2>Создать комнату 🎄</h2>

                    <label htmlFor="room-name">
                      Название комнаты
                    </label>

                    <input
                      id="room-name"
                      type="text"
                      value={roomName}
                      onChange={(event) => {
                        setRoomName(event.target.value);
                        setError("");
                      }}
                      placeholder="Например, Korean Class Secret Santa"
                      maxLength={50}
                    />

                    <p>Максимальное количество участников: 65</p>

                    {error && (
                      <p className="error">{error}</p>
                    )}

                    <button
                      className="primary-button"
                      onClick={createRoom}
                    >
                      Создать комнату
                    </button>
                  </>
                ) : (
                  <>
                    <h2>Комната создана! 🎉</h2>

                    <p>{createdRoom.name}</p>

                    <p>Код вашей комнаты:</p>

                    <h2 className="room-code">
                      {createdRoom.code}
                    </h2>

                    <button
                      className="primary-button"
                      onClick={copyCode}
                    >
                      {copied ? "Скопировано! ✓" : "Скопировать код"}
                    </button>

                    <p>
                      Поделитесь этим кодом с друзьями,
                      чтобы они могли найти комнату.
                    </p>
                  </>
                )}
              </>
            )}

            {modal === "join" && (
              <>
                <h2>Присоединиться 🎁</h2>

                <label htmlFor="room-code">
                  Код комнаты
                </label>

                <input
                  id="room-code"
                  type="text"
                  value={roomCode}
                  onChange={(event) => {
                    setRoomCode(event.target.value.toUpperCase());
                    setError("");
                  }}
                  placeholder="Введите код комнаты"
                  maxLength={6}
                />

                {error && (
                  <p className="error">{error}</p>
                )}

                <button
                  className="primary-button"
                  onClick={joinRoom}
                >
                  Найти комнату
                </button>
              </>
            )}

            {modal === "joined" && createdRoom && (
              <>
                <h2>Комната найдена! 🎄</h2>

                <p>{createdRoom.name}</p>

                <p>
                  Код комнаты: <strong>{createdRoom.code}</strong>
                </p>

                <p>
                  Комната найдена. Следующий этап —
                  присоединение участника.
                </p>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
