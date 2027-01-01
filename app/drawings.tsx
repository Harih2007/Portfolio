export function Skull({ index }: { index: number }) {
  return (
    <svg
      viewBox="0 0 240 170"
      aria-hidden="true"
      fill="var(--paper)"
      stroke="currentColor"
      strokeWidth="4"
      strokeLinejoin="round"
    >
      {[-1, 1].map((i) => (
        <g key={i} transform={"translate(120 85) rotate(" + i * 32 + ")"}>
          <path d="M-90 -8H90C94 -31 121 -15 109 0C121 15 94 31 90 8H-90C-94 31 -121 15 -109 0C-121 -15 -94 -31 -90 -8Z" />
        </g>
      ))}
      <path d="M65 83C36 -14 204 -14 175 83Q172 100 149 106L154 129Q120 161 86 129L91 106Q68 100 65 83Z" />
      <g fill="currentColor">
        <circle cx="93" cy="77" r="16" />
        <circle cx="147" cy="77" r="16" />
        <path d="M115 98L120 91L125 98Z" />
      </g>
      <path
        fill="none"
        strokeWidth="3"
        d="M90 111Q120 128 150 111M88 123Q120 143 152 123M104 116L102 139M136 116L138 139M120 119V144"
      />
      {index === 0 ? (
        <>
          <path d="M57 42Q68 -9 118 17Q172 -5 183 44Q120 60 57 42Z" />
          <path fill="currentColor" d="M52 41Q120 49 190 37V51Q118 62 52 53Z" />
        </>
      ) : index === 1 ? (
        <path
          fill="currentColor"
          d="M65 52Q119 26 175 48L202 30L191 51L207 66L173 59Q119 42 65 63ZM64 48L158 71Q163 94 143 94Q121 95 128 67Z"
        />
      ) : (
        <>
          <path d="M57 61Q68 -18 170 22L189 64Q122 34 57 61Z" />
          <path d="M43 62Q108 27 199 62L191 72Q135 47 50 71Z" />
        </>
      )}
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
