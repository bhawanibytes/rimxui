/** Who built what in the first version. The README has the same list. */
const team = [
  {
    name: "Bhawani Singh",
    github: "bhawanibytes",
    built: "Docs site, install commands, CLI tabs",
  },
  {
    name: "Kartik Dhawan",
    github: "kartik-dhawan-dev",
    built: "Docs layout, theme, Typography, Layout, List",
  },
  {
    name: "Abhishek Sajwan",
    github: "abhisheksajwan07",
    built:
      "Accordion, Chip, OTP input, Morphed button, Skeleton, Theme toggle, Chat notification, Countdown",
  },
  {
    name: "Vansh Singh Sura",
    github: "Vansh-2962",
    built: "Home page, installation guide, Card",
  },
  {
    name: "Md Arshad",
    github: "mdArshad10",
    built:
      "Input, Textarea, Label, Select, Checkbox, Radio button, Switch, first install files",
  },
  {
    name: "Rohit Rana",
    github: "rohittrana",
    built: "Navbar, Sidebar, Breadcrumbs, Pagination",
  },
  { name: "Pawan Prajapat", github: "Pawan-Prajapat", built: "Modal, Toast" },
  { name: "Vinay Rajput", github: "vinayrajput05", built: "Button" },
];

export function Team() {
  return (
    <ul className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
      {team.map(({ name, github, built }) => (
        <li key={github}>
          <a
            href={`https://github.com/${github}`}
            className="grid h-full content-start gap-3 rounded-[18px] bg-sunk p-4.5 transition-colors hover:bg-muted"
          >
            <img
              src={`https://github.com/${github}.png?size=96`}
              alt=""
              width={48}
              height={48}
              loading="lazy"
              className="size-12 rounded-full bg-muted"
            />
            <span>
              <span className="block font-semibold">{name}</span>
              <span className="mt-0.5 block text-[15px] text-muted-foreground">
                {built}
              </span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
