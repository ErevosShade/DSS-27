import { useId } from "react";

// Artwork uses a 160 x 80 pixel grid, with extra sky and ground for wide cards.
const scenes = {
  "hack-and-forge": {
    sky: ["#121254", "#425beb", "#a0caff"],
    subject: <g>
      <path fill="#101132" d="M51 57V19h3v-3h52v3h3v38h6v5h-4v3H49v-3h-4v-5z"/>
      <path fill="#b7cbff" d="M54 56V19h52v37zM48 58h64v3H48z"/>
      <path fill="#4756ae" d="M54 54h52v3H54zM70 58h20v2H70z"/>
      <path fill="#121539" d="M57 22h46v31H57z"/>
      <path fill="#5a76ff" d="M58 23h44v4H58z"/>
      <path fill="#fff" d="M60 24h2v2h-2zm4 0h2v2h-2zm4 0h2v2h-2z"/>
      <path fill="#d8ff00" d="M73 31v4h-4v3h-3v2h3v3h4v4h-5v-3h-4v-3h-3v-4h3v-3h4v-3zm14 0h5v3h4v3h3v4h-3v3h-4v3h-5v-4h4v-3h3v-2h-3v-3h-4z"/>
      <path fill="white" d="M81 30h4v6h-2v6h-2v6h-4v-6h2v-6h2z"/>
    </g>,
  },
  "coders-cup": {
    sky: ["#771e36", "#ee5d2c", "#ffdc6a"],
    subject: <g>
      <path fill="#421837" d="M59 14h42v5h10v16h-4v5h-6v4h-9v4h-6v6h7v4h5v8H62v-8h5v-4h7v-6h-6v-4h-9v-4h-6v-5h-4V19h10z"/>
      <path fill="#ffbb19" d="M60 22h-8v11h4v4h6v4h6v-4h-5v-4h-6v-7h3zm40 0h8v11h-4v4h-6v4h-6v-4h5v-4h6v-7h-3z"/>
      <path fill="#fff09a" d="M62 17h36v5H62zM77 46h6v10h-6zM70 56h20v3H70zM65 60h30v3H65z"/>
      <path fill="#ffcb23" d="M63 22h34v12h-3v5h-5v4h-5v3h-8v-3h-5v-4h-5v-5h-3z"/>
      <path fill="#e8761b" d="M91 22h6v12h-3v5h-5v4h-5v3h-5v-5h6v-4h4v-5h2z"/>
      <path fill="#fffbe1" d="M65 22h4v10h-4zm13 2h4v4h5v3h-3v3h1v3h-3v-2h-4v2h-3v-3h1v-3h-3v-3h5z"/>
    </g>,
  },
  "speakers-session": {
    sky: ["#062c30", "#078675", "#cbf973"],
    subject: <g>
      <path fill="#0b2732" d="M73 11h14v3h5v5h3v20h-3v5h-5v3H73v-3h-5v-5h-3V19h3v-5h5zM59 32h4v11h4v5h6v2h14v-2h6v-5h4V32h4v13h-4v5h-6v4h-8v6h10v5H67v-5h10v-6h-8v-4h-6v-5h-4z"/>
      <path fill="#e2ff96" d="M74 14h12v3h4v4h2v16h-3v4h-4v3H75v-3h-4v-4h-3V21h2v-4h4z"/>
      <path fill="#6cbb81" d="M85 17h5v4h2v16h-3v4h-4v3H75v-3h6v-4h4z"/>
      {[21,27,33].map(y=><path key={y} fill="#102735" d={`M68 ${y}h8v3h-8zm16 0h8v3h-8z`} />)}
      {[0,1].map(i=><g key={i} transform={i ? "translate(160 0) scale(-1 1)" : ""}>
        {[6,13,22,10,17,6].map((h,j)=><rect key={j} x={32+j*4} y={34-Math.floor(h/2)} height={h} width="2" fill="#d8ff86"/>)}
      </g>)}
    </g>,
  },
  "render-replicas": {
    sky: ["#361058", "#ab46cc", "#ffb39b"],
    subject: <g>
      <path fill="#211435" d="M60 11h50v39h-8v11H50V22h10z"/>
      <path fill="#e999ff" d="M63 14h44v33H63z"/>
      <path fill="#fff3de" d="M53 25h46v33H53z"/>
      <path fill="#6045a8" d="M56 28h40v23H56z"/>
      <path fill="#ffbf4e" d="M83 30h6v2h2v5h-2v2h-6v-2h-2v-5h2z"/>
      <path fill="#e68cf7" d="M56 46h4v-4h4v-4h4v-4h4v4h4v4h4v4h4v5H56z"/>
      <path fill="#392766" d="M68 51v-3h5v-4h5v-4h5v4h5v3h5v4z"/>
      <path fill="#ffdf63" stroke="#29143b" strokeWidth="2" d="M98 17h4v5h5v4h-5v5h-4v-5h-5v-4h5z"/>
    </g>,
  },
  "feature-selection-relay": {
    sky: ["#08214b", "#0d84d5", "#8ffff2"],
    subject: <g>
      <path fill="#101835" d="M59 14h44v31H65v21h-6z"/>
      {Array.from({length: 24}, (_,i)=><rect key={i} x={64+i%6*6} y={17+Math.floor(i/6)*6} width="6" height="6"
        fill={(i+Math.floor(i/6))%2 ? "#16294c" : "#fff"}/>)}
      <path fill="#d8ff00" stroke="#101835" strokeWidth="2" d="M83 35h13l-7 10h9L77 67l5-15h-9z"/>
    </g>,
  },
};

export default function EventArt({ id }: { id: string }) {
  const gradient = useId();
  const scene = scenes[id as keyof typeof scenes];
  if (!scene) return null;
  return (
    <svg className="event-art" aria-hidden="true" viewBox="0 0 160 80" preserveAspectRatio="xMidYMid slice" shapeRendering="crispEdges">
      <defs>
        <linearGradient id={gradient} x2="0" y2="1">
          {scene.sky.map((color,i)=><stop key={color} offset={i * .42} stopColor={color}/>)}
        </linearGradient>
      </defs>
      <rect width="160" height="80" fill={`url(#${gradient})`}/>
      <g fill="#fff" opacity=".65">
        {Array.from({length: 38}, (_,i)=><rect key={i} x={(i*61+11)%160} y={(i*i*7+i*9+5)%49} width="1" height="1"/>)}
        <path d="M39 16h2v3h3v2h-3v3h-2v-3h-3v-2h3zM118 30h2v2h2v2h-2v2h-2v-2h-2v-2h2z"/>
      </g>
      <path fill={scene.sky[0]} opacity=".5" d="M0 37h9v-5h7v6h7v5h7v6h14v6h18v5h36v-6h13v-7h10v-5h8v-6h8v-8h9v6h8v5h6v41H0z"/>
      <path fill={scene.sky[0]} d="M0 50h8v5h9v-8h8v10h8v4h12v4h18v3h33v-3h14v-5h9v-6h12v-6h6v5h7v-9h9v-4h7v40H0z"/>
      <path fill="#090b21" opacity=".75" d="M0 58h8v6h12v-4h6v8h15v4h78v-4h12v-5h10v-7h8v5h11v19H0z"/>
      <g className="event-emblem">{scene.subject}</g>
    </svg>
  );
}
