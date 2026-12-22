// Written by art/knight.py: change the drawing there.
export type Pose = 'still' | 'blink' | 'happy' | 'dizzy' | 'raised'
/** `colors` and `backs` hold a key of COLORS for each character of `blocks`; a space is none. */
export type Art = {
  columns: number
  rows: number
  poses: Record<Pose, { blocks: string[]; colors: string[]; backs: string[] }>
}

export const COLORS: Record<string, string> = {
  "0": "#ffffff",
  "1": "#fafdff",
  "2": "#fafdfe",
  "3": "#fef4e6",
  "4": "#fef0dc",
  "5": "#eef3f9",
  "6": "#faf0e2",
  "7": "#e7ebf1",
  "8": "#e0e6ed",
  "9": "#f3e2c8",
  ":": "#dadfe7",
  ";": "#fbdcb2",
  "<": "#f6d4a8",
  "=": "#f5d5ab",
  ">": "#f2d1a7",
  "?": "#000000",
  "@": "#ecc9a0",
  "A": "#f0c796",
  "B": "#f7cf6a",
  "C": "#ead0b2",
  "D": "#ebcd83",
  "E": "#d2d7df",
  "F": "#e1c6a7",
  "G": "#f4bdae",
  "H": "#f2be3f",
  "I": "#dfba91",
  "J": "#d7af87",
  "K": "#dcbb66",
  "L": "#dea777",
  "M": "#e4a587",
  "N": "#bfc3cb",
  "O": "#b4bfce",
  "P": "#baaea2",
  "Q": "#a8aeb7",
  "R": "#cba37c",
  "S": "#c69b6e",
  "T": "#a19c83",
  "U": "#989ca3",
  "V": "#f09189",
  "W": "#ec8878",
  "X": "#bd8d63",
  "Y": "#a58b73",
  "Z": "#998067",
  "[": "#de6267",
  "]": "#b87e45",
  "^": "#b07d54",
  "_": "#9f724f",
  "a": "#a97045",
  "b": "#8a909b",
  "c": "#7f90ac",
  "d": "#788aa4",
  "e": "#788aa3",
  "f": "#7e828c",
  "g": "#8f7562",
  "h": "#72737a",
  "i": "#687180",
  "j": "#5f6c84",
  "k": "#5f646f",
  "l": "#e8485a",
  "m": "#d55653",
  "n": "#8e5f3c",
  "o": "#7e5639",
  "p": "#80634c",
  "q": "#525560",
  "r": "#694b38",
  "s": "#53392a",
  "t": "#474c59",
  "u": "#42444e",
  "v": "#403a3a",
  "w": "#343641",
  "x": "#3a2d2a",
  "y": "#2b2221",
  "z": "#1a1416"
}

/** The largest first. */
export const KNIGHT: Art[] = [
 {
  "columns": 24,
  "rows": 14,
  "poses": {
   "still": {
    "blocks": [
     "                        ",
     "   ▟▙   ▗        ▗      ",
     "   ▌▌   ▐▀▙▄▖▘▖▄▛▖▖     ",
     "   ▌▌   ▘▛▀▛▀▀▖▀▀▌▌     ",
     "   ▌▌  ▗▘▘▌▘▘▌▌▖▌▌▙     ",
     "   ▌▌  ▌▀▝▘▘▀▀▀▝▘▘▌▙    ",
     "   ▌▌ ▝▀▀▘▘▘▀▀▀▘▘▘▘▛    ",
     "   ▌▌  ▀▀▀▌▀▘▀▘▘▌▘▛▘    ",
     "   ▌▌    ▜▀▀▘▀▝▀▀▌  ▗▄  ",
     "   ▌▌  ▄▟▝▞▖▀▖▀▞▀▖▙▄▝▘▀▄",
     " ▄▄▀▀▄▟▀▀▀▘▌▀▌▀▞▀▞▌▙ ▐▌▌",
     "   ▘▌▛▀▀▀▛▘▀▀▝▀▘▌▀▀▛▀▘▘▀",
     "   ▟▛   ▗▟▖▀▛▀▖▛▀▀▝▞▘▛  ",
     "   ▝▘   ▜▀▀▀▀▀▜▀▀▀▀     "
    ],
    "colors": [
     "                        ",
     "   7d   L        L      ",
     "   1d   LLLl0l0lLVL     ",
     "   1d   LVVmll3lVVL     ",
     "   1d  >J;;a;=>RIRX     ",
     "   1d  @;00z=>@00zXa    ",
     "   1d JI@zzz@IIzzz^a    ",
     "   1d  XRJJ34[49Xaaa    ",
     "   1d    o^S4z4^as  @J  ",
     "   1d  :5hQhNUQqU:bxr_nx",
     " HH9TBKfQQbvEhQb:UUw ^nn",
     "   gJYQftwwQQhfih:QzvSnx",
     "   ]n   =YZuuuuwtqyRXn  ",
     "   HH   YIR_szgIR^r     "
    ],
    "backs": [
     "                        ",
     "                        ",
     "   8d    V  lll VL      ",
     "   8d   LG@L93[XML      ",
     "   8d   =;S@;<@^JS      ",
     "   8d  >=zzz@@Izzz^     ",
     "   8d  SIzzzC[Fzzza     ",
     "   8d   XS994z4Faa      ",
     "   8d     sornrry       ",
     "   8d    :q77QNU5N   nn ",
     "   ]H  QqqqENUUvfNk   nz",
     "   ISvq  kkqqtuwNUkvS_n ",
     "          uwttwqZpxZn   ",
     "         rrs   rrs      "
    ]
   },
   "blink": {
    "blocks": [
     "                        ",
     "   ▟▙   ▗        ▗      ",
     "   ▌▌   ▐▀▙▄▖▘▖▄▛▖▖     ",
     "   ▌▌   ▘▛▀▛▀▀▖▀▀▌▌     ",
     "   ▌▌  ▗▘▘▌▘▘▌▌▖▌▌▙     ",
     "   ▌▌  ▌▀▘▘▘▀▀▀▘▘▘▌▙    ",
     "   ▌▌ ▝▀▀▀▀▀▀▀▀▀▀▀▘▛    ",
     "   ▌▌  ▀▀▀▌▀▘▀▘▘▌▘▛▘    ",
     "   ▌▌    ▜▀▀▘▀▝▀▀▌  ▗▄  ",
     "   ▌▌  ▄▟▝▞▖▀▖▀▞▀▖▙▄▝▘▀▄",
     " ▄▄▀▀▄▟▀▀▀▘▌▀▌▀▞▀▞▌▙ ▐▌▌",
     "   ▘▌▛▀▀▀▛▘▀▀▝▀▘▌▀▀▛▀▘▘▀",
     "   ▟▛   ▗▟▖▀▛▀▖▛▀▀▝▞▘▛  ",
     "   ▝▘   ▜▀▀▀▀▀▜▀▀▀▀     "
    ],
    "colors": [
     "                        ",
     "   7d   L        L      ",
     "   1d   LLLl0l0lLVL     ",
     "   1d   LVVmll3lVVL     ",
     "   1d  >J;;a;=>RIRX     ",
     "   1d  @;<<<=>@<<<Xa    ",
     "   1d JI@zzz@IIzzz^a    ",
     "   1d  XRJJ34[49Xaaa    ",
     "   1d    o^S4z4^as  @J  ",
     "   1d  :5hQhNUQqU:bxr_nx",
     " HH9TBKfQQbvEhQb:UUw ^nn",
     "   gJYQftwwQQhfih:QzvSnx",
     "   ]n   =YZuuuuwtqyRXn  ",
     "   HH   YIR_szgIR^r     "
    ],
    "backs": [
     "                        ",
     "                        ",
     "   8d    V  lll VL      ",
     "   8d   LG@L93[XML      ",
     "   8d   =;S@;<@^JS      ",
     "   8d  >=<<<@@I<<<^     ",
     "   8d  SI<<<C[F<<<a     ",
     "   8d   XS994z4Faa      ",
     "   8d     sornrry       ",
     "   8d    :q77QNU5N   nn ",
     "   ]H  QqqqENUUvfNk   nz",
     "   ISvq  kkqqtuwNUkvS_n ",
     "          uwttwqZpxZn   ",
     "         rrs   rrs      "
    ]
   },
   "happy": {
    "blocks": [
     "                        ",
     "   ▟▙   ▗        ▗      ",
     "   ▌▌   ▐▀▙▄▖▘▖▄▛▖▖     ",
     "   ▌▌   ▘▛▀▛▀▀▖▀▀▌▌     ",
     "   ▌▌  ▗▘▘▌▘▘▌▌▖▌▌▙     ",
     "   ▌▌  ▌▀▘▀▘▀▀▀▘▀▘▌▙    ",
     "   ▌▌ ▝▀▀▀▘▀▀▀▀▀▘▀▘▛    ",
     "   ▌▌  ▀▀▀▌▀▘▀▘▘▌▘▛▘    ",
     "   ▌▌    ▜▀▀▘▀▝▀▀▌  ▗▄  ",
     "   ▌▌  ▄▟▝▞▖▀▖▀▞▀▖▙▄▝▘▀▄",
     " ▄▄▀▀▄▟▀▀▀▘▌▀▌▀▞▀▞▌▙ ▐▌▌",
     "   ▘▌▛▀▀▀▛▘▀▀▝▀▘▌▀▀▛▀▘▘▀",
     "   ▟▛   ▗▟▖▀▛▀▖▛▀▀▝▞▘▛  ",
     "   ▝▘   ▜▀▀▀▀▀▜▀▀▀▀     "
    ],
    "colors": [
     "                        ",
     "   7d   L        L      ",
     "   1d   LLLl0l0lLVL     ",
     "   1d   LVVmll3lVVL     ",
     "   1d  >J;;a;=>RIRX     ",
     "   1d  @;<<<=>@<<<Xa    ",
     "   1d JI@z<z@IIz<z^a    ",
     "   1d  XRJJ34[49Xaaa    ",
     "   1d    o^S4z4^as  @J  ",
     "   1d  :5hQhNUQqU:bxr_nx",
     " HH9TBKfQQbvEhQb:UUw ^nn",
     "   gJYQftwwQQhfih:QzvSnx",
     "   ]n   =YZuuuuwtqyRXn  ",
     "   HH   YIR_szgIR^r     "
    ],
    "backs": [
     "                        ",
     "                        ",
     "   8d    V  lll VL      ",
     "   8d   LG@L93[XML      ",
     "   8d   =;S@;<@^JS      ",
     "   8d  >=<z<@@I<z<^     ",
     "   8d  SI<<<C[F<<<a     ",
     "   8d   XS994z4Faa      ",
     "   8d     sornrry       ",
     "   8d    :q77QNU5N   nn ",
     "   ]H  QqqqENUUvfNk   nz",
     "   ISvq  kkqqtuwNUkvS_n ",
     "          uwttwqZpxZn   ",
     "         rrs   rrs      "
    ]
   },
   "dizzy": {
    "blocks": [
     "                        ",
     "   ▟▙   ▗        ▗      ",
     "   ▌▌   ▐▀▙▄▖▘▖▄▛▖▖     ",
     "   ▌▌   ▘▛▀▛▀▀▖▀▀▌▌     ",
     "   ▌▌  ▗▘▘▌▘▘▌▌▖▌▌▙     ",
     "   ▌▌  ▌▀▀▀▀▀▀▀▀▀▀▌▙    ",
     "   ▌▌ ▝▀▀▀▀▀▀▀▀▀▀▀▘▛    ",
     "   ▌▌  ▀▀▀▌▀▘▀▘▘▌▘▛▘    ",
     "   ▌▌    ▜▀▀▘▀▝▀▀▌  ▗▄  ",
     "   ▌▌  ▄▟▝▞▖▀▖▀▞▀▖▙▄▝▘▀▄",
     " ▄▄▀▀▄▟▀▀▀▘▌▀▌▀▞▀▞▌▙ ▐▌▌",
     "   ▘▌▛▀▀▀▛▘▀▀▝▀▘▌▀▀▛▀▘▘▀",
     "   ▟▛   ▗▟▖▀▛▀▖▛▀▀▝▞▘▛  ",
     "   ▝▘   ▜▀▀▀▀▀▜▀▀▀▀     "
    ],
    "colors": [
     "                        ",
     "   7d   L        L      ",
     "   1d   LLLl0l0lLVL     ",
     "   1d   LVVmll3lVVL     ",
     "   1d  >J;;a;=>RIRX     ",
     "   1d  @;z<z=>@z<zXa    ",
     "   1d JI@<z<@II<z<^a    ",
     "   1d  XRJJ34[49Xaaa    ",
     "   1d    o^S4z4^as  @J  ",
     "   1d  :5hQhNUQqU:bxr_nx",
     " HH9TBKfQQbvEhQb:UUw ^nn",
     "   gJYQftwwQQhfih:QzvSnx",
     "   ]n   =YZuuuuwtqyRXn  ",
     "   HH   YIR_szgIR^r     "
    ],
    "backs": [
     "                        ",
     "                        ",
     "   8d    V  lll VL      ",
     "   8d   LG@L93[XML      ",
     "   8d   =;S@;<@^JS      ",
     "   8d  >=<z<@@I<z<^     ",
     "   8d  SIz<zC[Fz<za     ",
     "   8d   XS994z4Faa      ",
     "   8d     sornrry       ",
     "   8d    :q77QNU5N   nn ",
     "   ]H  QqqqENUUvfNk   nz",
     "   ISvq  kkqqtuwNUkvS_n ",
     "          uwttwqZpxZn   ",
     "         rrs   rrs      "
    ]
   },
   "raised": {
    "blocks": [
     "   ▐▖                   ",
     "   ▌▌   ▗        ▗      ",
     "   ▌▌   ▐▀▙▄▖▘▖▄▛▖▖     ",
     "   ▌▌   ▘▛▀▛▀▀▖▀▀▌▌     ",
     "   ▌▌  ▗▘▘▌▘▘▌▌▖▌▌▙     ",
     "   ▌▌  ▌▀▝▘▘▀▀▀▝▘▘▌▙    ",
     "   ▌▌ ▝▀▀▘▘▘▀▀▀▘▘▘▘▛    ",
     "   ▌▌  ▀▀▀▌▀▘▀▘▘▌▘▛▘    ",
     "   ▌▌    ▜▀▀▘▀▝▀▀▌  ▗▄  ",
     "  ▗▀▀  ▄▟▝▞▖▀▖▀▞▀▖▙▄▝▘▀▄",
     " ▀▀▛▀▀▀▀▘▝▘▌▀▌▀▞▀▞▌▙ ▐▌▌",
     "   ▜▀▀▀▀▀▛▘▀▀▝▀▘▌▀▀▛▀▘▘▀",
     "   ▜▛   ▗▟▖▀▛▀▖▛▀▀▝▞▘▛  ",
     "        ▜▀▀▀▀▀▜▀▀▀▀     "
    ],
    "colors": [
     "   Qe                   ",
     "   1d   L        L      ",
     "   1d   LLLl0l0lLVL     ",
     "   1d   LVVmll3lVVL     ",
     "   1d  >J;;a;=>RIRX     ",
     "   1d  @;00z=>@00zXa    ",
     "   1d JI@zzz@IIzzz^a    ",
     "   1d  XRJJ34[49Xaaa    ",
     "   1d    o^S4z4^as  @J  ",
     "  B5d  hNhQhNUQqU:bxr_nx",
     " HH]XDDQfUbvEhQb:UUw ^nn",
     "   XSpqwwuwQQhfih:QzvSnx",
     "   H]   =YZuuuuwtqyRXn  ",
     "        YIR_szgIR^r     "
    ],
    "backs": [
     "                        ",
     "   8d                   ",
     "   8d    V  lll VL      ",
     "   8d   LG@L93[XML      ",
     "   8d   =;S@;<@^JS      ",
     "   8d  >=zzz@@Izzz^     ",
     "   8d  SIzzzC[Fzzza     ",
     "   8d   XS994z4Faa      ",
     "   8d     sornrry       ",
     "   =T    :q77QNU5N   nn ",
     "   FIYUituqENUUvfNk   nz",
     "    r    kkqqtuwNUkvS_n ",
     "          uwttwqZpxZn   ",
     "         rrs   rrs      "
    ]
   }
  }
 },
 {
  "columns": 18,
  "rows": 10,
  "poses": {
   "still": {
    "blocks": [
     "  ▗               ",
     "  ▌▌  ▄▄ ▄▄▗▄▌    ",
     "  ▌▌  ▛▀▀▝▘▀▀▖    ",
     "  ▌▌ ▗▘▘▘▀▘▝▌▌▖   ",
     "  ▌▌ ▀▀▘▘▖▀▘▘▘▀   ",
     "  ▌▌ ▝▜▀▀▛▖▀▘▛▘   ",
     "  ▌▌ ▗▄▀▛▀▀▖▀▄▄▟▙▖",
     " ▄▀▀▄▖▀▀▌▘▌▛▀▝▛ ▖▌",
     "  ▜▛▀▀▀▖▀▀▝▘▀▀▛▞▛ ",
     "  ▝▘  ▀▀▌▀▜▝▀▛▀▀  "
    ],
    "colors": [
     "  8               ",
     "  1d  LL llLLL    ",
     "  1d  LVllllVL    ",
     "  1d >>;a;=aIR^   ",
     "  1d @>0zCI0zXa   ",
     "  1d XSI6GzCXaa   ",
     "  1d 85xgooQxQwp_n",
     " H9TDPNQu:hf:bt Xn",
     "  SXhkwxhkqtQQvXn ",
     "  HH  @IpvqZRopn  "
    ],
    "backs": [
     "                  ",
     "  7               ",
     "  7   MGS44XML    ",
     "  7   ;;==@IJX    ",
     "  7  SIzz@Fzz^a   ",
     "  7    XJzGRa     ",
     "  7    U58NpE     ",
     "  ]S UqqNQQubQy ny",
     "       uttuwtwRp  ",
     "      ppr  po     "
    ]
   },
   "blink": {
    "blocks": [
     "  ▗               ",
     "  ▌▌  ▄▄ ▄▄▗▄▌    ",
     "  ▌▌  ▛▀▀▝▘▀▀▖    ",
     "  ▌▌ ▗▘▘▘▀▘▝▌▌▖   ",
     "  ▌▌ ▀▀▀▀▖▀▀▀▘▀   ",
     "  ▌▌ ▝▜▀▀▛▖▀▘▛▘   ",
     "  ▌▌ ▗▄▀▛▀▀▖▀▄▄▟▙▖",
     " ▄▀▀▄▖▀▀▌▘▌▛▀▝▛ ▖▌",
     "  ▜▛▀▀▀▖▀▀▝▘▀▀▛▞▛ ",
     "  ▝▘  ▀▀▌▀▜▝▀▛▀▀  "
    ],
    "colors": [
     "  8               ",
     "  1d  LL llLLL    ",
     "  1d  LVllllVL    ",
     "  1d >>;a;=aIR^   ",
     "  1d @><<CI<<Xa   ",
     "  1d XSI6GzCXaa   ",
     "  1d 85xgooQxQwp_n",
     " H9TDPNQu:hf:bt Xn",
     "  SXhkwxhkqtQQvXn ",
     "  HH  @IpvqZRopn  "
    ],
    "backs": [
     "                  ",
     "  7               ",
     "  7   MGS44XML    ",
     "  7   ;;==@IJX    ",
     "  7  SIzz@Fzz^a   ",
     "  7    XJzGRa     ",
     "  7    U58NpE     ",
     "  ]S UqqNQQubQy ny",
     "       uttuwtwRp  ",
     "      ppr  po     "
    ]
   },
   "happy": {
    "blocks": [
     "  ▗               ",
     "  ▌▌  ▄▄ ▄▄▗▄▌    ",
     "  ▌▌  ▛▀▀▝▘▀▀▖    ",
     "  ▌▌ ▗▘▘▘▀▘▝▌▌▖   ",
     "  ▌▌ ▀▀▞▞▖▀▞▞▘▀   ",
     "  ▌▌ ▝▜▀▀▛▖▀▘▛▘   ",
     "  ▌▌ ▗▄▀▛▀▀▖▀▄▄▟▙▖",
     " ▄▀▀▄▖▀▀▌▘▌▛▀▝▛ ▖▌",
     "  ▜▛▀▀▀▖▀▀▝▘▀▀▛▞▛ ",
     "  ▝▘  ▀▀▌▀▜▝▀▛▀▀  "
    ],
    "colors": [
     "  8               ",
     "  1d  LL llLLL    ",
     "  1d  LVllllVL    ",
     "  1d >>;a;=aIR^   ",
     "  1d @>z<CIz<Xa   ",
     "  1d XSI6GzCXaa   ",
     "  1d 85xgooQxQwp_n",
     " H9TDPNQu:hf:bt Xn",
     "  SXhkwxhkqtQQvXn ",
     "  HH  @IpvqZRopn  "
    ],
    "backs": [
     "                  ",
     "  7               ",
     "  7   MGS44XML    ",
     "  7   ;;==@IJX    ",
     "  7  SI<z@F<z^a   ",
     "  7    XJzGRa     ",
     "  7    U58NpE     ",
     "  ]S UqqNQQubQy ny",
     "       uttuwtwRp  ",
     "      ppr  po     "
    ]
   },
   "dizzy": {
    "blocks": [
     "  ▗               ",
     "  ▌▌  ▄▄ ▄▄▗▄▌    ",
     "  ▌▌  ▛▀▀▝▘▀▀▖    ",
     "  ▌▌ ▗▘▘▘▀▘▝▌▌▖   ",
     "  ▌▌ ▀▀▞▞▖▀▞▞▘▀   ",
     "  ▌▌ ▝▜▀▀▛▖▀▘▛▘   ",
     "  ▌▌ ▗▄▀▛▀▀▖▀▄▄▟▙▖",
     " ▄▀▀▄▖▀▀▌▘▌▛▀▝▛ ▖▌",
     "  ▜▛▀▀▀▖▀▀▝▘▀▀▛▞▛ ",
     "  ▝▘  ▀▀▌▀▜▝▀▛▀▀  "
    ],
    "colors": [
     "  8               ",
     "  1d  LL llLLL    ",
     "  1d  LVllllVL    ",
     "  1d >>;a;=aIR^   ",
     "  1d @>zzCIzzXa   ",
     "  1d XSI6GzCXaa   ",
     "  1d 85xgooQxQwp_n",
     " H9TDPNQu:hf:bt Xn",
     "  SXhkwxhkqtQQvXn ",
     "  HH  @IpvqZRopn  "
    ],
    "backs": [
     "                  ",
     "  7               ",
     "  7   MGS44XML    ",
     "  7   ;;==@IJX    ",
     "  7  SI<<@F<<^a   ",
     "  7    XJzGRa     ",
     "  7    U58NpE     ",
     "  ]S UqqNQQubQy ny",
     "       uttuwtwRp  ",
     "      ppr  po     "
    ]
   },
   "raised": {
    "blocks": [
     "  ▐▖              ",
     "  ▌▌  ▄▄ ▄▄▗▄▌    ",
     "  ▌▌  ▛▀▀▝▘▀▀▖    ",
     "  ▌▌ ▗▘▘▘▀▘▝▌▌▖   ",
     "  ▌▌ ▀▀▘▘▖▀▘▘▘▀   ",
     "  ▌▌ ▝▜▀▀▛▖▀▘▛▘   ",
     "  ▌▌ ▗▄▀▛▀▀▖▀▄▄▟▙▖",
     " ▀▛▞▀▘▀▀▌▘▌▛▀▝▛ ▖▌",
     "  ▐▌  ▝▖▀▀▝▘▀▀▛▞▛ ",
     "      ▀▀▌▀▜▝▀▛▀▀  "
    ],
    "colors": [
     "  Nd              ",
     "  1d  LL llLLL    ",
     "  1d  LVllllVL    ",
     "  1d >>;a;=aIR^   ",
     "  1d @>0zCI0zXa   ",
     "  1d XSI6GzCXaa   ",
     "  1d E5xgooQxQwp_n",
     " H]DBRkUu:hf:bt Xn",
     "  ]]  uxhkqtQQvXn ",
     "      @IpvqZRopn  "
    ],
    "backs": [
     "                  ",
     "  7               ",
     "  7   MGS44XML    ",
     "  7   ;;==@IJX    ",
     "  7  SIzz@Fzz^a   ",
     "  7    XJzGRa     ",
     "  7    U58NpE     ",
     "  FXfiuqNQQubQy ny",
     "       uttuwtwRp  ",
     "      ppr  po     "
    ]
   }
  }
 },
 {
  "columns": 14,
  "rows": 7,
  "poses": {
   "still": {
    "blocks": [
     " ▌  ▛▄▛▘▄▖    ",
     " ▌ ▘▖▛▝▘▖▛▝▖  ",
     " ▌ ▘▘▘▀▀▘▘▘▌  ",
     " ▌ ▜▘▘▛▖▘▘▛▘  ",
     "▛▀▀▘▖▀▀▀▖▝▖▜▖ ",
     "▝▀▀▖▝▀▀▀▝▛▘▟▘ ",
     "   ▘▀▛▀▜▀▝▝▘  "
    ],
    "colors": [
     " 5  AWllWV    ",
     " 5 A]A33]A]]  ",
     " 5 A0zAA0zA]  ",
     " 5 AA4Gz4AA]  ",
     "SHHjj]]]jjjA] ",
     "jojjOEOOOOjL] ",
     "   jOPOPOjA]  "
    ],
    "backs": [
     " c  V 3l A    ",
     " c AA]AAA]A   ",
     " c Azz44zzA   ",
     " c  A4zG4A]   ",
     "5o5OO5OOO:    ",
     " H Ojjjjjj    ",
     "   FA   AF    "
    ]
   },
   "blink": {
    "blocks": [
     " ▌  ▛▄▛▘▄▖    ",
     " ▌ ▘▖▛▝▘▖▛▝▖  ",
     " ▌ ▘▀▀▀▀▀▀▘▌  ",
     " ▌ ▜▘▘▛▖▘▘▛▘  ",
     "▛▀▀▘▖▀▀▀▖▝▖▜▖ ",
     "▝▀▀▖▝▀▀▀▝▛▘▟▘ ",
     "   ▘▀▛▀▜▀▝▝▘  "
    ],
    "colors": [
     " 5  AWllWV    ",
     " 5 A]A33]A]]  ",
     " 5 AAAAAAAA]  ",
     " 5 AA4Gz4AA]  ",
     "SHHjj]]]jjjA] ",
     "jojjOEOOOOjL] ",
     "   jOPOPOjA]  "
    ],
    "backs": [
     " c  V 3l A    ",
     " c AA]AAA]A   ",
     " c Azz44zzA   ",
     " c  A4zG4A]   ",
     "5o5OO5OOO:    ",
     " H Ojjjjjj    ",
     "   FA   AF    "
    ]
   },
   "happy": {
    "blocks": [
     " ▌  ▛▄▛▘▄▖    ",
     " ▌ ▘▖▛▝▘▖▛▝▖  ",
     " ▌ ▘▞▞▀▀▞▞▘▌  ",
     " ▌ ▜▘▘▛▖▘▘▛▘  ",
     "▛▀▀▘▖▀▀▀▖▝▖▜▖ ",
     "▝▀▀▖▝▀▀▀▝▛▘▟▘ ",
     "   ▘▀▛▀▜▀▝▝▘  "
    ],
    "colors": [
     " 5  AWllWV    ",
     " 5 A]A33]A]]  ",
     " 5 AzAAAzAA]  ",
     " 5 AA4Gz4AA]  ",
     "SHHjj]]]jjjA] ",
     "jojjOEOOOOjL] ",
     "   jOPOPOjA]  "
    ],
    "backs": [
     " c  V 3l A    ",
     " c AA]AAA]A   ",
     " c AAz44AzA   ",
     " c  A4zG4A]   ",
     "5o5OO5OOO:    ",
     " H Ojjjjjj    ",
     "   FA   AF    "
    ]
   },
   "dizzy": {
    "blocks": [
     " ▌  ▛▄▛▘▄▖    ",
     " ▌ ▘▖▛▝▘▖▛▝▖  ",
     " ▌ ▘▞▞▀▀▞▞▘▌  ",
     " ▌ ▜▘▘▛▖▘▘▛▘  ",
     "▛▀▀▘▖▀▀▀▖▝▖▜▖ ",
     "▝▀▀▖▝▀▀▀▝▛▘▟▘ ",
     "   ▘▀▛▀▜▀▝▝▘  "
    ],
    "colors": [
     " 5  AWllWV    ",
     " 5 A]A33]A]]  ",
     " 5 AzzAAzzA]  ",
     " 5 AA4Gz4AA]  ",
     "SHHjj]]]jjjA] ",
     "jojjOEOOOOjL] ",
     "   jOPOPOjA]  "
    ],
    "backs": [
     " c  V 3l A    ",
     " c AA]AAA]A   ",
     " c AAA44AAA   ",
     " c  A4zG4A]   ",
     "5o5OO5OOO:    ",
     " H Ojjjjjj    ",
     "   FA   AF    "
    ]
   },
   "raised": {
    "blocks": [
     " ▌  ▛▄▛▘▄▖    ",
     " ▌ ▘▖▛▝▘▖▛▝▖  ",
     " ▌ ▘▘▘▀▀▘▘▘▌  ",
     "▛▀▀▜▘▘▛▖▘▘▛▘  ",
     "▝▀▀▘▖▀▀▀▖▝▖▜▖ ",
     "   ▖▝▀▀▀▝▛▘▟▘ ",
     "   ▘▀▛▀▜▀▝▝▘  "
    ],
    "colors": [
     " 5  AWllWV    ",
     " 5 A]A33]A]]  ",
     " 5 A0zAA0zA]  ",
     "SHHAA4Gz4AA]  ",
     "jojjj]]]jjjA] ",
     "   jOEOOOOjL] ",
     "   jOPOPOjA]  "
    ],
    "backs": [
     " c  V 3l A    ",
     " c AA]AAA]A   ",
     " c Azz44zzA   ",
     "5o5 A4zG4A]   ",
     " H OO5OOO:    ",
     "   Ojjjjjj    ",
     "   FA   AF    "
    ]
   }
  }
 }
]
