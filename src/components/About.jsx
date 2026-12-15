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
          <h2>A bit about me.</h2>
          <p>
            I’m Lachie, a ServiceNow developer on an in-house platform team. I like the whole job:
            understanding the problem, building something clean, and sticking around to make sure it
            actually helps the people using it.
          </p>
          <p>
            Replace this paragraph with your own story: how you got into ServiceNow, how long you
            have been on the platform, the modules you know best, any certifications (CSA, CAD and
            so on) and something you are proud of building.
          </p>
        </div>
      </div>
    </section>
  )
}
