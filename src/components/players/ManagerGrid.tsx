export interface Manager {
  id: string;
  name: string;
  image: string;
}

const managers: Manager[] = [
  { id: "17612855678093", name: "Mori Naoki", image: "https://efimg.com/efootballhub22/images/coach_cards/17612855678093.png" },
  { id: "17613124114064", name: "Funakoshi Yuzo", image: "https://efimg.com/efootballhub22/images/coach_cards/17613124114064.png" },
  { id: "17608829042904", name: "Pep Guardiola", image: "https://efimg.com/efootballhub22/images/coach_cards/17608829042904.png" },
  { id: "17610976628416", name: "Hansi Flick", image: "https://efimg.com/efootballhub22/images/coach_cards/17610976628416.png" },
  { id: "17612587240688", name: "Kawai Kenta", image: "https://efimg.com/efootballhub22/images/coach_cards/17612587240688.png" },
  { id: "17612318806425", name: "Matsuhashi R.", image: "https://efimg.com/efootballhub22/images/coach_cards/17612318806425.png" },
  { id: "17609634349155", name: "Arsene Wenger", image: "https://efimg.com/efootballhub22/images/coach_cards/17609634349155.png" },
  { id: "17610708192989", name: "Mikel Arteta", image: "https://efimg.com/efootballhub22/images/coach_cards/17610708192989.png" },
  { id: "17611781828416", name: "Michael Skibbe", image: "https://efimg.com/efootballhub22/images/coach_cards/17611781828416.png" },
  { id: "17612050370230", name: "Adachi Ryo", image: "https://efimg.com/efootballhub22/images/coach_cards/17612050370230.png" },
  { id: "17610439428265", name: "Niko Kovac", image: "https://efimg.com/efootballhub22/images/coach_cards/17610439428265.png" },
  { id: "17609902880787", name: "Jurgen Klopp", image: "https://efimg.com/efootballhub22/images/coach_cards/17609902880787.png" },
];

export function ManagerGrid() {
  return (
    <section className="manager-section">
      <div className="section-heading manager-heading">
        <div><span className="eyebrow">TEAM STAFF</span><h2>Latest <em>managers.</em></h2></div>
        <a className="manager-all-link" href="https://efhub.com/managers" target="_blank" rel="noreferrer">View all managers <span>↗</span></a>
      </div>
      <div className="manager-grid">
        {managers.map((manager) => (
          <a className="manager-card" href={`https://efhub.com/managers/${manager.id}`} target="_blank" rel="noreferrer" key={manager.id}>
            <img src={manager.image} alt={manager.name} loading="lazy" />
            <span>{manager.name}</span>
          </a>
        ))}
      </div>
    </section>
  );
}
