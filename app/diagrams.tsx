// Each illustration lives entirely inside the card, including its labels.
function Label({
  x,
  y,
  step,
  children,
}: {
  x: number;
  y: number;
  step: number;
  children: string;
}) {
  const width = children.length * 13 + 34;
  return (
    <g transform={"translate(" + x + " " + y + ")"}>
      <g className={"label step" + step}>
        <rect
          x={-width / 2}
          y="-21"
          width={width}
          height="42"
          rx="21"
          fill="currentColor"
          stroke="none"
        />
        <text
          x="0"
          y="7"
          fontFamily="var(--display)"
          fontSize="21"
          fontWeight="600"
          textAnchor="middle"
          stroke="none"
          fill="var(--paper)"
        >
          {children}
        </text>
      </g>
    </g>
  );
}
function Scanner({
  x,
  y,
  w,
  h,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
}) {
  return (
    <g transform={"translate(" + x + " " + y + ")"}>
      <svg
        width={w}
        height={h}
        style={{ width: w, height: h }}
        viewBox="0 0 120 100"
        preserveAspectRatio="none"
      >
        <path d="M2 22V2H22 M98 2H118V22 M118 78V98H98 M22 98H2V78" />
        <path className="sweep" strokeWidth="4" d="M4 6H116" />
      </svg>
    </g>
  );
}
function Trail({ d }: { d: string }) {
  return <path className="flow" strokeDasharray="2 12" strokeWidth="4" d={d} />;
}
function Terra() {
  return (
    <>
      <g className="ghost">
        <path d="M-10 50L138 15L327 79L463 16L632 80M-10 290L131 229L322 293L480 235L621 270M145 10L130 332M325 20L312 326M471 15L477 311" />
        <path d="M-10 150Q119 41 260 189T620 161M-10 167Q119 58 260 206T620 178" />
      </g>
      <path
        d="M83 171C74 98 144 119 177 85Q196 161 97 168M75 187L145 125M106 158L104 139M123 144H145"
        fill="var(--paper)"
      />
      <Scanner x={53} y={72} w={146} h={130} />
      <Trail d="M201 145 C268 149 225 252 307 248S357 121 436 130" />
      {[
        [393, 177],
        [490, 190],
        [411, 101],
        [514, 123],
      ].map(([x, y], i) => (
        <g key={x} transform={"translate(" + x + " " + y + ")"}>
          <g
            className="colony"
            style={{ animationDelay: 0.6 + i * 0.21 + "s" }}
          >
            <path d="M-7 6Q-13 -8 11 -10Q13 9 -7 6L4 -4" fill="var(--paper)" />
          </g>
        </g>
      ))}
      <circle cx="463" cy="158" r="39" className="beacon" />
      <circle cx="463" cy="158" r="30" className="beacon delayed" />
      <path
        className="growing-path"
        d="M394 177Q370 95 411 101T514 123Q551 199 490 190"
        pathLength="1"
      />
      <circle cx="463" cy="158" r="12" fill="currentColor" />
      <path d="M463 154Q404 84 463 75Q522 84 463 154Z" fill="var(--paper)" />
      <circle cx="463" cy="103" r="11" />
      <Label x={128} y={240} step={1}>
        Field photo
      </Label>
      <Label x={303} y={67} step={2}>
        Species ID
      </Label>
      <Label x={461} y={253} step={3}>
        Local alert
      </Label>
    </>
  );
}
function Road() {
  return (
    <>
      <path
        className="ghost"
        d="M0 93H600M21 91V58H63V91M514 92V29H549V92M160 338L279 93M555 338L356 93M372 338L339 93"
      />
      <path
        d="M84 142L190 165L179 207L74 183ZM84 187V227H52M180 169L203 167L196 213L180 202"
        fill="var(--paper)"
      />
      <Trail d="M203 187L387 208" />
      <g className="traffic">
        <g fill="var(--paper)">
          <path d="M369 177L389 129H491L511 177V223H369ZM370 176H510M381 191H401M481 191H500M386 224V234H398V224M485 224V234H497V224" />
          <rect x="413" y="194" width="54" height="21" rx="3" />
        </g>
        <path d="M422 201V208M431 201V208M443 201V208M448 201V208M457 201V208" />
      </g>
      <path className="beam" d="M409 212H471" strokeWidth="5" />
      <path
        className="plate-lock"
        d="M404 201v-14h16m39 0h16v14m0 4v14h-16m-39 0h-16v-14"
      />
      <Scanner x={342} y={104} w={197} h={148} />
      <Label x={133} y={274} step={1}>
        Road camera
      </Label>
      <Label x={286} y={54} step={2}>
        Read plate
      </Label>
      <Label x={448} y={286} step={3}>
        Plate detected
      </Label>
    </>
  );
}
function Seal() {
  return (
    <>
      <path
        className="ghost"
        d="M-50 78Q41 33 103 78T249 78T395 78T541 78T687 78M-50 95Q41 50 103 95T249 95T395 95T541 95T687 95M30 338Q78 300 54 257M78 338Q81 318 113 301M547 337Q510 303 559 255"
      />
      <Trail d="M81 225Q215 109 281 182T455 149" />
      <g className="tracking">
        <g className="swim" fill="var(--paper)">
          <circle className="bubble" cx="510" cy="145" r="5" />
          <circle className="bubble delayed" cx="525" cy="135" r="3" />
          <path d="M496 154Q437 91 391 147L362 122L367 184L391 162Q450 211 496 154ZM420 129L436 115L452 131M457 136Q440 155 458 175" />
          <circle cx="474" cy="151" r="3" fill="currentColor" />
        </g>
        <Scanner x={337} y={98} w={188} h={118} />
      </g>
      <circle cx="80" cy="225" r="7" fill="currentColor" />
      <Label x={117} y={263} step={1}>
        Video frame
      </Label>
      <Label x={268} y={53} step={2}>
        Detect fish
      </Label>
      <Label x={442} y={267} step={3}>
        Track motion
      </Label>
    </>
  );
}
function Faber() {
  return (
    <>
      <rect
        x="183"
        y="65"
        width="234"
        height="210"
        rx="7"
        fill="var(--paper)"
      />
      <path d="M183 94H417M198 80H199M211 80H212M224 80H225" />
      <rect x="232" y="131" width="127" height="97" className="ghost" />
      <path
        className="design-stroke"
        pathLength="1"
        d="M232 228L286 169L310 192L332 168L359 202"
      />
      <circle cx="258" cy="155" r="9" className="edit-point" />
      <Scanner x={224} y={123} w={143} h={113} />
      <Trail d="M55 181Q96 107 209 137M395 226Q467 262 540 177" />
      <g fill="currentColor">
        <path className="cursor-one" d="M166 174L212 141L199 197L189 174Z" />
        <path className="cursor-two" d="M385 210L439 228L415 237L405 256Z" />
      </g>
      <Label x={100} y={72} step={1}>
        Design
      </Label>
      <Label x={505} y={128} step={2}>
        Co-edit
      </Label>
      <Label x={300} y={305} step={3}>
        Synced
      </Label>
    </>
  );
}
function Room() {
  return (
    <>
      <g className="ghost">
        <path d="M31 93L80 124H174L221 93M80 124V209L31 249H221L174 209V124M80 209H174M380 93L426 124H523L569 93M426 124V209L380 249H569L523 209V124M426 209H523" />
      </g>
      <path d="M31 93H221V249H31ZM380 93H569V249H380ZM97 143H149V185H97ZM123 143V185M462 143H496V165H462Z" />
      <path
        className="growing-path"
        pathLength="1"
        d="M380 249L426 209V124L523 124V209L569 249M426 209H523"
      />
      <Scanner x={23} y={86} w={206} h={170} />
      <Trail d="M239 163H364" />
      <g className="furnish" fill="var(--paper)">
        <path d="M436 213V189Q436 178 449 178H507Q519 178 519 189V213ZM430 199H445V211H511V199H526V223H430ZM440 224V230M516 224V230M478 178V211M401 171L411 145H425L435 171ZM418 172V213M409 213H427" />
      </g>
      <Label x={125} y={293} step={1}>
        Room photo
      </Label>
      <Label x={300} y={50} step={2}>
        AI redesign
      </Label>
      <Label x={475} y={293} step={3}>
        New layout
      </Label>
    </>
  );
}
function Reclaim() {
  return (
    <>
      <path
        className="ghost"
        d="M-10 38H182V97H351V263H612M299 -5V82H426V5M22 324L265 196H395M-5 270H158V352"
      />
      <path
        d="M57 142L124 115L192 142V213L124 240L57 213ZM57 142L124 169L192 142M124 169V240M88 130L157 157V181"
        fill="var(--paper)"
      />
      <Trail d="M203 196H253V145H312V214H411" />
      <g className="parcel">
        <path d="M-12 -10H12V10H-12ZM0 -10V-3" fill="var(--paper)" />
      </g>
      <path
        d="M421 150H539V237H421ZM408 151L427 100H533L552 151Q539 173 524 151Q509 173 495 151Q480 173 465 151Q451 173 437 151Q423 173 408 151ZM440 237V189H473V237M490 188H522V210H490Z"
        fill="var(--paper)"
      />
      <circle className="beacon" cx="456" cy="204" r="10" />
      <Scanner x={396} y={83} w={167} h={173} />
      <Label x={125} y={283} step={1}>
        List scrap
      </Label>
      <Label x={294} y={60} step={2}>
        Find nearby
      </Label>
      <Label x={476} y={292} step={3}>
        Local shop
      </Label>
    </>
  );
}
function Mantis() {
  return (
    <>
      <path
        d="M24 230H72V195H23M286 273H223V314H286M155 266H238V223M21 323H83V296"
        className="ghost"
      />
      <g transform="translate(170 82)">
        <path d="M-30 33V-10Q-30 -27 -15 -27H15Q30 -27 30 -10V33Q30 42 20 42H-20Q-30 42 -30 33ZM-10 -27V-36H10V-27M-18 7H18V29H-18Z" />
      </g>
      <path
        className="audio-echo"
        d="M212 55Q235 79 212 107M222 47Q250 79 222 115"
      />
      <Scanner x={111} y={26} w={118} h={119} />
      <Trail d="M92 392C236 330 38 247 166 149" />
      <circle cx="92" cy="402" r="30" className="beacon" />
      <g transform="translate(92 402)">
        <circle r="37" />
        {[5, 13, 21, 13, 5].map((h, i) => (
          <path
            key={i}
            className="voice-bar"
            style={{ animationDelay: i * -0.13 + "s" }}
            d={"M" + (i - 2) * 10 + " " + -h + "v" + h * 2}
          />
        ))}
      </g>
      <Label x={150} y={492} step={1}>
        Find my bag
      </Label>
      <Label x={164} y={282} step={2}>
        Voice guidance
      </Label>
      <Label x={157} y={180} step={3}>
        Backpack ahead
      </Label>
    </>
  );
}
const scenes = [Terra, Road, Seal, Faber, Room, Reclaim, Mantis];
export function Explanation({ i }: { i: number }) {
  const Scene = scenes[i];
  return (
    <span className="explain" aria-hidden="true">
      <i className="paper-fold" />
      <svg
        viewBox={i === 6 ? "0 0 300 538" : "0 0 600 338"}
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <Scene />
      </svg>
    </span>
  );
}
