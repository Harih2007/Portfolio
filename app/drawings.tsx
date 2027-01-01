// All three copperplate illustrations also appear on the smaller case files.
function Threshold() {
  return (
    <>
      <g strokeWidth="1.4" fill="none">
        <path d="M21 150H221M43 155H180M10 146H60M184 146H228M34 136H65M183 137H208" />
        <path d="M56 91V72Q56 8 120 8Q184 8 184 72V91M52 56L39 52M189 56L203 50M67 23L60 14M173 23L181 13" />
      </g>
      <path d="M63 137V71a57 57 0 0 1 114 0V137Z" />
      <path fill="currentColor" d="M75 137V71a45 45 0 0 1 90 0V137Z" />
      <path
        d="M61 70H76M65 49L78 54M77 32L88 41M97 18L103 29M143 19L137 29M163 32L153 41M174 49L162 54M165 70H179M63 89H76M63 110H76M164 89H177M164 110H177"
        strokeWidth="2"
      />
      <path d="M109 10H131L127 31H113Z" />
      <path d="M59 133H181L186 141H54ZM51 141H189L202 149H39Z" />
      <g stroke="var(--paper)" fill="none" strokeWidth="1.7">
        <path d="M89 130L109 107H134L155 130M99 129L112 108M119 130V108M106 113L135 113M101 120H144M94 126H151" />
        <path
          className="threshold-glint"
          d="M110 47L112 57L120 59L112 61L110 71L108 61L100 59L108 57ZM92 77V87M87 82H97"
        />
      </g>
      <g className="door-leaf">
        <path d="M128 41L171 65V136L128 158Z" fill="#e9c993" />
        <path
          d="M134 53L164 69V93L134 91ZM134 109L164 105V131L134 146Z"
          strokeWidth="2"
        />
        <path
          d="M138 60L159 71V89M138 141V113L159 109M157 77V88M154 81V88M142 115V133"
          fill="none"
          strokeWidth="1.4"
        />
        <circle cx="136" cy="100" r="4.2" />
      </g>
      <path
        fill="currentColor"
        d="M40 74L43 86L51 88L43 90L40 102L38 90L29 88L38 86ZM198 104L201 112L208 115L201 117L198 125L196 117L188 115L196 112Z"
        strokeWidth="1"
      />
    </>
  );
}
function Junction() {
  return (
    <>
      <g fill="none" strokeWidth="1.4">
        <circle cx="120" cy="86" r="64" strokeDasharray="3 5" />
        <circle cx="120" cy="86" r="58" />
        <path d="M70 18L79 26M81 12L86 21M59 27L70 32M170 18L161 26M159 12L154 21M181 27L170 32M112 14H128M112 157H128" />
      </g>
      <path
        d="M39 40H71Q82 40 82 51V60Q82 66 98 66M39 132H71Q82 132 82 121V110Q82 104 98 104M41 85H199M150 67H158Q168 67 168 57V44Q168 33 178 33H197M150 105H158Q168 105 168 115V128Q168 139 180 139H197"
        strokeWidth="9"
        fill="none"
      />
      <g
        stroke="var(--paper)"
        fill="none"
        strokeWidth="2.5"
        strokeDasharray="4 7"
        className="junction-flow"
      >
        <path d="M39 40H71Q82 40 82 51V60Q82 66 98 66M39 132H71Q82 132 82 121V110Q82 104 98 104M41 85H199M150 67H158Q168 67 168 57V44Q168 33 178 33H197M150 105H158Q168 105 168 115V128Q168 139 180 139H197" />
      </g>
      {[
        [33, 40],
        [33, 85],
        [33, 132],
        [205, 33],
        [205, 85],
        [205, 139],
      ].map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="12" />
          <circle
            cx={x}
            cy={y}
            r="5"
            fill={i === 3 ? "#a95035" : "currentColor"}
            stroke="none"
          />
        </g>
      ))}
      <path
        fill="currentColor"
        d="M120 31L160 48V93Q159 119 120 140Q81 119 80 93V48Z"
      />
      <path
        d="M120 39L153 53V91Q152 112 120 132Q88 112 87 91V53Z"
        stroke="var(--paper)"
        strokeWidth="1.6"
        fill="none"
      />
      <path d="M109 108L114 87A15 15 0 1 1 126 87L131 108Z" stroke="none" />
      <path
        strokeWidth="1.2"
        d="M107 54L98 62M114 51L98 68M142 93L135 101M140 101L134 108"
        fill="none"
        stroke="var(--paper)"
      />
    </>
  );
}
function Dispatch() {
  return (
    <g transform="rotate(-6 120 85)">
      <path
        d="M11 66H39M22 76H46M8 124H29M198 65H229M198 72H215M201 133H225M54 155H172"
        strokeWidth="1.8"
      />
      <path
        d="M42 64L111 19Q119 13 127 19L198 64V145H42Z"
        fill="currentColor"
      />
      <g className="torn-message">
        <path d="M57 111V26L73 21L84 27L102 17L118 24L131 14L143 20L159 12L181 18V108Z" />
        <path
          d="M72 41H116M72 53H155M72 65H136M72 77H148"
          fill="none"
          strokeWidth="2.5"
        />
        <path d="M72 41H90M122 53H143M93 65H110" strokeWidth="6" />
        <path
          d="M138 30L157 21L169 24M94 14L104 5L115 9M161 49L170 41M163 55L172 47"
          strokeWidth="1.5"
          fill="none"
        />
      </g>
      <path d="M42 63L120 111L198 63V145H42Z" />
      <path d="M42 144L99 99L114 109L127 103L135 99L198 144Z" fill="#ecd0a0" />
      <path
        d="M52 78L79 95M159 99L185 82M53 139L79 118M63 139L80 125M177 137L166 128"
        strokeWidth="1.5"
      />
      <g className="postal-seal">
        <path
          d="M101 101Q102 85 118 87Q130 82 136 94Q147 104 137 116Q133 128 120 125Q105 130 103 116Q95 111 101 101Z"
          fill="#a95035"
        />
        <circle
          cx="120"
          cy="106"
          r="13"
          stroke="var(--paper)"
          strokeWidth="1.4"
          fill="none"
        />
        <path
          d="M113 107Q114 97 120 98T127 107Q140 112 120 112T113 107Z"
          stroke="none"
        />
      </g>
    </g>
  );
}
export function CaseEmblem({ index }: { index: number }) {
  return (
    <svg
      className="case-emblem"
      viewBox="0 0 240 170"
      aria-hidden="true"
      fill="var(--paper)"
      stroke="currentColor"
      strokeWidth="3.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {index === 0 ? <Threshold /> : index === 1 ? <Junction /> : <Dispatch />}
    </svg>
  );
}
const sketches = [
  "M78 165H222L212 143H88ZM96 142Q147 99 100 84L132 59L126 37L175 55Q211 86 196 142ZM118 142Q180 112 158 87L112 96L99 84M129 72L137 69M166 52Q207 79 185 143M91 154H210",
  "M75 162L139 98M67 155L103 119L118 134L82 170ZM114 123L133 76M114 123L161 104M139 98C80 40 186 -8 208 44C228 91 165 124 139 98ZM128 65L168 105M137 46L186 96M151 32L201 82M170 26L207 63M136 91L197 30M148 102L206 44M126 76L179 23M164 105L212 57M212 140Q194 153 211 162L223 157L248 113L203 130ZM212 140L248 113M223 157L212 140",
  "M66 73H234V165H66ZM66 72L60 47L222 11L228 36ZM66 96H234M97 73L78 95M137 73L118 95M177 73L158 95M217 73L198 95M86 41L109 62M125 33L147 53M167 23L190 44M137 109L168 130L137 149Z",
  "M26 45L270 24L260 149L36 170ZM31 96L94 40L67 104L150 35L108 96L190 31L167 89L237 31L220 74L266 51M56 117Q97 85 128 124M171 119Q214 70 249 94M79 105C72 151 110 157 111 111M192 101C190 143 226 141 226 89M90 105L99 136L102 108ZM201 97L208 125L214 91ZM114 146L87 148M197 139L223 134M37 60L13 55M266 120L291 115",
  "M65 26H234V149H65ZM65 52H234M77 40H81M92 40H96M107 40H111M81 67H142V128H81ZM81 67L142 128M81 128L142 67M160 70H216M160 84H204M160 98H187M182 111L196 168L208 148L231 142Z",
];
export function Sketch({ i }: { i: number }) {
  const parts = sketches[i].split(
    i === 1 ? "M212 140" : i === 4 ? "M182 111" : "|",
  );
  return (
    <svg
      data-sketch={i}
      viewBox="0 0 300 200"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {i === 0 && (
        <g className="checkerboard" strokeWidth="1.4">
          <path d="M17 187L64 145H231L282 187Z" fill="#fff7e9" />
          <path
            d="M41 165L64 145H97L85 165ZM85 165H129L125 187H72ZM129 165L132 145H165L168 165ZM168 165H211L226 187H172ZM211 165L200 145H231L256 165Z"
            fill="#9e6a53"
          />
          <path d="M41 165H256M85 165L72 187M211 165L226 187" />
        </g>
      )}
      {i === 1 && (
        <path
          className="rally-path"
          strokeWidth="1.8"
          d="M113 62Q216 -15 223 146"
          strokeDasharray="4 8"
        />
      )}
      <g className="sketch-subject">
        <g stroke="none">
          {i === 0 && (
            <>
              <path
                fill="#d58b4c"
                d="M78 165H222L212 143H88ZM96 142Q147 99 100 84L132 59L126 37L175 55Q211 86 196 142Z"
              />
              <path
                fill="#ffda92"
                d="M96 142Q147 99 100 84L132 59L126 37L166 52Q192 72 172 109L158 87L112 96Q148 110 118 142Z"
              />
            </>
          )}
          {i === 1 && (
            <>
              <path
                fill="#9ee3d3"
                d="M139 98C80 40 186 -8 208 44C228 91 165 124 139 98Z"
              />
              <path fill="#ff7952" d="M67 155L103 119L118 134L82 170Z" />
            </>
          )}
          {i === 2 && (
            <>
              <path fill="#99b9fa" d="M66 73H234V165H66Z" />
              <path
                fill="#ffda75"
                d="M66 72L60 47L222 11L228 36ZM66 73H234V96H66Z"
              />
              <path fill="#ff7357" d="M137 109L168 130L137 149Z" />
            </>
          )}
          {i === 3 && (
            <>
              <path fill="#ffdfc9" d="M26 45L270 24L260 149L36 170Z" />
              <path
                fill="#9173c6"
                d="M26 45L270 24L266 51L220 74L237 31L167 89L190 31L108 96L150 35L67 104L94 40L31 96Z"
              />
              <path
                fill="#5bbec9"
                d="M79 105C72 151 110 157 111 111Q96 98 79 105M192 101C190 143 226 141 226 89Q207 90 192 101"
              />
            </>
          )}
          {i === 4 && (
            <>
              <path fill="#f5edf9" d="M65 26H234V149H65Z" />
              <path fill="#b794f3" d="M65 26H234V52H65Z" />
              <path fill="#73d6be" d="M81 67H142V128H81Z" />
            </>
          )}
        </g>
        <path d={parts[0]} strokeWidth="4" />
        <path
          d={parts[0]}
          transform="translate(2 -2) rotate(1 150 100)"
          strokeWidth="1.2"
        />
        {i === 3 && (
          <g className="anime-blink" strokeWidth="3.5" fill="#ffdfc9">
            <path
              stroke="none"
              d="M62 114Q90 94 121 113V136L65 141ZM181 104Q209 79 242 95V131L187 139Z"
            />
            <path
              d="M65 119Q87 132 119 113M182 110Q213 122 237 98"
              fill="none"
            />
          </g>
        )}
        {i === 4 && (
          <g className="wireframe" strokeWidth="2.5">
            <path d="M81 67H142V128H81Z" fill="#73d6be" />
            <path
              d="M82 113L98 91L118 109L126 100L141 117V127H82Z"
              fill="#95aaf2"
            />
            <circle cx="126" cy="83" r="7" fill="#ffdd92" />
          </g>
        )}
      </g>
      {i === 1 && (
        <g className="shuttle" strokeWidth="3.5">
          <path fill="#ff7952" d="M212 140Q194 153 211 162L223 157Z" />
          <path fill="#ffe18b" d="M212 140L203 130L248 113L223 157Z" />
          <path d={"M212 140" + parts[1]} />
        </g>
      )}
      {i === 2 && (
        <g className="cut-strip" strokeWidth="2.4">
          <path d="M35 161H262V185H35Z" fill="#fff7e9" />
          <path d="M39 166H94V180H39Z" fill="#8fcab9" />
          <path d="M99 166H166V180H99Z" fill="#a6acf5" />
          <path d="M171 166H256V180H171Z" fill="#e7ac75" />
          <path
            className="playhead"
            strokeWidth="3.5"
            d="M47 156V192M42 154H52L47 161Z"
            fill="#ff7357"
          />
        </g>
      )}
      {i === 4 && (
        <path
          className="layout-pointer"
          strokeWidth="4"
          d={"M182 111" + parts[1]}
          fill="#ff7e60"
        />
      )}
      {i !== 0 && i !== 2 && (
        <path d="M34 177Q112 170 261 179L87 184L220 188" strokeWidth="2" />
      )}
    </svg>
  );
}
