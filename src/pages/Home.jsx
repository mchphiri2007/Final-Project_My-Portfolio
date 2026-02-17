import Button from '../components/Button';

function Home() {
  return (
    <section className="hero">
      <img src="/profile.png" alt="Michael Phiri" />
      <h1>Michael Phiri</h1>
      <p>Futuristic Web & React Developer</p>
      <Button onClick={() => window.location.href='/contact'}>Hire Me</Button>
    </section>
  );
}

export default Home;
