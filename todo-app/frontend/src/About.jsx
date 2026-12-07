function About({ count, onCount }) {
  return (
    <>
      <h2>About</h2>
      <button type="button" className="counter" onClick={onCount}>
        Count is {count}
      </button>
    </>
  );
}
export default About;
