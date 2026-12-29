
import Announcement from "../components/Announcement";

function Home({ setModal }) {
  return (
    <main className="hero">

      <Announcement />

      <div className="decorations">
        🎄 ✧ 🎁 ✧ 🎄
      </div>

      <h1>
        Магия подарков.
        <br />
        <span>Тайна сюрпризов.</span>
      </h1>

      <p className="description">
        Собери друзей, создай комнату и узнай,
        кому ты подаришь немного рождественского счастья.
      </p>

      <div className="actions">
        <button
          className="primary-button"
          onClick={() => setModal("create")}
        >
          + Создать комнату
        </button>

        <button
          className="secondary-button"
          onClick={() => setModal("join")}
        >
          Присоединиться к комнате
        </button>
      </div>

      <section className="how-section">
        <h2>Как это работает?</h2>

        <div className="steps">

          <div className="step">
            <div className="step-icon">👥</div>
            <h3>Соберитесь</h3>
            <p>Пригласите друзей в свою комнату.</p>
          </div>

          <div className="step">
            <div className="step-icon">🎴</div>
            <h3>Перемешайте</h3>
            <p>Пусть случайность выберет получателя.</p>
          </div>

          <div className="step">
            <div className="step-icon">🎁</div>
            <h3>Подарите</h3>
            <p>Подготовьте особенный сюрприз.</p>
          </div>

        </div>
      </section>

      <footer>
        Сделано с любовью к рождественской магии ✦
        <br />
        © 2026 HoHoSecret
      </footer>

    </main>
  );
}

export default Home;
