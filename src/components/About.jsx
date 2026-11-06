import portrait from '../assets/portrait.jpg'

export default function About() {
  return (
    <section id="about">
      <div className="about">
        <img
          className="portrait"
          src={portrait}
          alt="A golden retriever resting its head on a lap"
          width="540"
          height="568"
        />
        <div>
          <h2>Just me, on purpose.</h2>
          <p>
            I’m Lachie, a ServiceNow consultant who got tired of seeing good implementations turn
            into frustrating ones. Working solo means every client gets my full attention, and
            every decision has a person behind it.
          </p>
          <p>
            Replace this paragraph with your own story: your years on the platform, the industries
            you know, and what made you start out on your own.
          </p>
        </div>
      </div>
    </section>
  )
}
