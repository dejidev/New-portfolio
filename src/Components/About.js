import { jobs } from "../data";
import Desk from "./Desk";

const About = () => (
  <section id="about" className="scroll-mt-[4.5rem] pt-28 md:pt-40">
    <div className="wrap">
      <h2 className="heading">
        A bit <em className="text-muted">about me</em>
      </h2>
      <div className="mt-10 md:mt-14">
        <Desk />
      </div>
    </div>

    <div className="wrap mt-28 md:mt-40">
      <h2 className="heading">
        Where I've <em className="text-muted">worked</em>
      </h2>
      <ol className="mt-10 border-t border-ink">
        {jobs.map((job) => (
          <li
            key={job.place}
            className="group grid gap-x-10 gap-y-2 border-b border-line py-7 transition-colors duration-300 hover:bg-sage md:grid-cols-[1fr_1.35fr_auto]"
          >
            <div className="transition-transform duration-300 ease-out motion-safe:md:group-hover:translate-x-5">
              <h3 className="font-serif text-4xl leading-tight tracking-[-0.02em]">{job.place}</h3>
              <p className="text-muted">{job.role}</p>
            </div>
            <p className="max-w-[56ch] self-center leading-relaxed">{job.text}</p>
            <p className="self-center whitespace-nowrap text-muted md:w-48 md:pr-4 md:text-right">{job.dates}</p>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export default About;
