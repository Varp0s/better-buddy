// Written by art/knight.py: change the drawing there.
export type Pose = 'still' | 'blink' | 'happy' | 'dizzy' | 'raised'
/** Each row of `dots` has its colours in the same row of `colors`, a key of COLORS per character. */
export type Art = {
  columns: number
  rows: number
  poses: Record<Pose, { dots: string[]; colors: string[] }>
}

export const COLORS: Record<string, string> = {
  "A": "#fafdfc",
  "B": "#eef2f7",
  "C": "#e5e9ef",
  "D": "#f5e4d1",
  "E": "#f8dab2",
  "F": "#d5dae1",
  "G": "#f1d0a6",
  "H": "#e9cab3",
  "I": "#d4c7c0",
  "J": "#c5cad1",
  "K": "#eacd88",
  "L": "#ecc59e",
  "M": "#f5bf3c",
  "N": "#e1c2a6",
  "O": "#e1bb94",
  "P": "#f2c662",
  "Q": "#f1a391",
  "R": "#dea776",
  "S": "#000000",
  "T": "#beb3a9",
  "U": "#d6af83",
  "V": "#cca47e",
  "W": "#b2b9c4",
  "X": "#a0a9b5",
  "Y": "#e39e7b",
  "Z": "#c99c71",
  "a": "#f18988",
  "b": "#bb9069",
  "c": "#bc885a",
  "d": "#a89789",
  "e": "#8c939f",
  "f": "#788aa4",
  "g": "#788aa3",
  "h": "#ad8663",
  "i": "#7c818c",
  "j": "#ea766f",
  "k": "#b17d52",
  "l": "#ac744a",
  "m": "#a86e44",
  "n": "#9d7251",
  "o": "#ec5559",
  "p": "#926340",
  "q": "#807772",
  "r": "#606979",
  "s": "#8c5c3a",
  "t": "#6f625e",
  "u": "#5a5458",
  "v": "#4b5566"
}

/** The largest first. */
export const KNIGHT: Art[] = [
 {
  "columns": 24,
  "rows": 14,
  "poses": {
   "still": {
    "dots": [
     "                        ",
     "   ⣾⣧   ⢀⡀       ⣀      ",
     "   ⣿⣿   ⣸⣿⣶⣄⣀⣀⣀⣤⣾⣿⡄     ",
     "   ⣿⣿   ⣿⣿⣿⠻⢿⣿⠿⢾⣿⣿⡇     ",
     "   ⣿⣿  ⢠⣿⣿⣿⣷⣾⣿⣶⣿⣿⣿⣧     ",
     "   ⣿⣿ ⢀⣿⣿⢟⡛⢿⣿⣿⣿⢟⡛⢿⣿⣧    ",
     "   ⣿⣿ ⠘⣿⣿⡈ ⣸⣿⣿⣿⡈ ⣸⣿⡿    ",
     "   ⣿⣿  ⠹⣿⣿⣿⣿⠿⠻⠿⣿⣿⣿⡿⠁    ",
     "   ⣿⣿   ⠈⠙⠻⠿⣿⣿⡿⠿⠟⠉  ⢠⣤⡀ ",
     "   ⣿⣿  ⣠⣶⣶⣌⢿⣿⢿⣿⢯⣾⣿⣶⡄⠈⢿⣷⡀",
     " ⠶⠶⣿⣿⣶⣶⣭⣝⢿⡿⣸⣿⢸⣿⡜⡿⣻⣛⠇ ⣸⣿⡇",
     "   ⣾⣿⡞⠿⠿⠛⢨⣑⣛⣛⣘⣛⡛⣾⣿⣿ ⣴⣿⡿⠁",
     "   ⣸⡇   ⣀⣠⣉⠭⣭⣭⡭⢅⣙⣛⡁⣾⣿⠟⠁ ",
     "   ⠉⠁   ⠻⠿⠿⠿⠂ ⠺⠿⠿⠿⠃⠈⠁   "
    ],
    "colors": [
     "                        ",
     "   Bf   RR       R      ",
     "   Bf   RYRRoajRYYR     ",
     "   Bf   RQQoaajjaYR     ",
     "   Bf  GGEOUEEGcOVb     ",
     "   Bf OGEEDEGLLLNZcm    ",
     "   Bf UULD HLOOD klm    ",
     "   Bf  cZVHDDHDHkmmm    ",
     "   Bf   lkkcckckmm  LUp ",
     "   Bf  FBFWBCFJWCJevhpss",
     " MMKZPPWXerFJWXXJFev hss",
     "   LOVervriXeirrWWe Ukss",
     "   ck   GEdrvvvqiqtZnss ",
     "   MM   UVbns VVbnpps   "
    ]
   },
   "blink": {
    "dots": [
     "                        ",
     "   ⣾⣧   ⢀⡀       ⣀      ",
     "   ⣿⣿   ⣸⣿⣶⣄⣀⣀⣀⣤⣾⣿⡄     ",
     "   ⣿⣿   ⣿⣿⣿⠻⢿⣿⠿⢾⣿⣿⡇     ",
     "   ⣿⣿  ⢠⣿⣿⣿⣷⣾⣿⣶⣿⣿⣿⣧     ",
     "   ⣿⣿ ⢀⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣧    ",
     "   ⣿⣿ ⠘⣿⣿⣉⣉⣹⣿⣿⣿⣉⣉⣹⣿⡿    ",
     "   ⣿⣿  ⠹⣿⣿⣿⣿⠿⠻⠿⣿⣿⣿⡿⠁    ",
     "   ⣿⣿   ⠈⠙⠻⠿⣿⣿⡿⠿⠟⠉  ⢠⣤⡀ ",
     "   ⣿⣿  ⣠⣶⣶⣌⢿⣿⢿⣿⢯⣾⣿⣶⡄⠈⢿⣷⡀",
     " ⠶⠶⣿⣿⣶⣶⣭⣝⢿⡿⣸⣿⢸⣿⡜⡿⣻⣛⠇ ⣸⣿⡇",
     "   ⣾⣿⡞⠿⠿⠛⢨⣑⣛⣛⣘⣛⡛⣾⣿⣿ ⣴⣿⡿⠁",
     "   ⣸⡇   ⣀⣠⣉⠭⣭⣭⡭⢅⣙⣛⡁⣾⣿⠟⠁ ",
     "   ⠉⠁   ⠻⠿⠿⠿⠂ ⠺⠿⠿⠿⠃⠈⠁   "
    ],
    "colors": [
     "                        ",
     "   Bf   RR       R      ",
     "   Bf   RYRRoajRYYR     ",
     "   Bf   RQQoaajjaYR     ",
     "   Bf  GGEOUEEGcOVb     ",
     "   Bf OGEEEEGLLOUZcm    ",
     "   Bf UULLLGLOOUZclm    ",
     "   Bf  cZVHDDHDHkmmm    ",
     "   Bf   lkkcckckmm  LUp ",
     "   Bf  FBFWBCFJWCJevhpss",
     " MMKZPPWXerFJWXXJFev hss",
     "   LOVervriXeirrWWe Ukss",
     "   ck   GEdrvvvqiqtZnss ",
     "   MM   UVbns VVbnpps   "
    ]
   },
   "happy": {
    "dots": [
     "                        ",
     "   ⣾⣧   ⢀⡀       ⣀      ",
     "   ⣿⣿   ⣸⣿⣶⣄⣀⣀⣀⣤⣾⣿⡄     ",
     "   ⣿⣿   ⣿⣿⣿⠻⢿⣿⠿⢾⣿⣿⡇     ",
     "   ⣿⣿  ⢠⣿⣿⣿⣷⣾⣿⣶⣿⣿⣿⣧     ",
     "   ⣿⣿ ⢀⣿⣿⡿⠿⣿⣿⣿⣿⡿⠿⣿⣿⣧    ",
     "   ⣿⣿ ⠘⣿⣿⣠⣦⣘⣿⣿⣿⣠⣦⣘⣿⡿    ",
     "   ⣿⣿  ⠹⣿⣿⣿⣿⠿⠻⠿⣿⣿⣿⡿⠁    ",
     "   ⣿⣿   ⠈⠙⠻⠿⣿⣿⡿⠿⠟⠉  ⢠⣤⡀ ",
     "   ⣿⣿  ⣠⣶⣶⣌⢿⣿⢿⣿⢯⣾⣿⣶⡄⠈⢿⣷⡀",
     " ⠶⠶⣿⣿⣶⣶⣭⣝⢿⡿⣸⣿⢸⣿⡜⡿⣻⣛⠇ ⣸⣿⡇",
     "   ⣾⣿⡞⠿⠿⠛⢨⣑⣛⣛⣘⣛⡛⣾⣿⣿ ⣴⣿⡿⠁",
     "   ⣸⡇   ⣀⣠⣉⠭⣭⣭⡭⢅⣙⣛⡁⣾⣿⠟⠁ ",
     "   ⠉⠁   ⠻⠿⠿⠿⠂ ⠺⠿⠿⠿⠃⠈⠁   "
    ],
    "colors": [
     "                        ",
     "   Bf   RR       R      ",
     "   Bf   RYRRoajRYYR     ",
     "   Bf   RQQoaajjaYR     ",
     "   Bf  GGEOUEEGcOVb     ",
     "   Bf OGEEEEGLLOUZcm    ",
     "   Bf UUOOOELOOUbklm    ",
     "   Bf  cZVHDDHDHkmmm    ",
     "   Bf   lkkcckckmm  LUp ",
     "   Bf  FBFWBCFJWCJevhpss",
     " MMKZPPWXerFJWXXJFev hss",
     "   LOVervriXeirrWWe Ukss",
     "   ck   GEdrvvvqiqtZnss ",
     "   MM   UVbns VVbnpps   "
    ]
   },
   "dizzy": {
    "dots": [
     "                        ",
     "   ⣾⣧   ⢀⡀       ⣀      ",
     "   ⣿⣿   ⣸⣿⣶⣄⣀⣀⣀⣤⣾⣿⡄     ",
     "   ⣿⣿   ⣿⣿⣿⠻⢿⣿⠿⢾⣿⣿⡇     ",
     "   ⣿⣿  ⢠⣿⣿⣿⣷⣾⣿⣶⣿⣿⣿⣧     ",
     "   ⣿⣿ ⢀⣿⣿⠻⡿⢻⣿⣿⣿⠻⡿⢻⣿⣧    ",
     "   ⣿⣿ ⠘⣿⣿⢃⣄⢻⣿⣿⣿⢃⣄⢻⣿⡿    ",
     "   ⣿⣿  ⠹⣿⣿⣿⣿⠿⠻⠿⣿⣿⣿⡿⠁    ",
     "   ⣿⣿   ⠈⠙⠻⠿⣿⣿⡿⠿⠟⠉  ⢠⣤⡀ ",
     "   ⣿⣿  ⣠⣶⣶⣌⢿⣿⢿⣿⢯⣾⣿⣶⡄⠈⢿⣷⡀",
     " ⠶⠶⣿⣿⣶⣶⣭⣝⢿⡿⣸⣿⢸⣿⡜⡿⣻⣛⠇ ⣸⣿⡇",
     "   ⣾⣿⡞⠿⠿⠛⢨⣑⣛⣛⣘⣛⡛⣾⣿⣿ ⣴⣿⡿⠁",
     "   ⣸⡇   ⣀⣠⣉⠭⣭⣭⡭⢅⣙⣛⡁⣾⣿⠟⠁ ",
     "   ⠉⠁   ⠻⠿⠿⠿⠂ ⠺⠿⠿⠿⠃⠈⠁   "
    ],
    "colors": [
     "                        ",
     "   Bf   RR       R      ",
     "   Bf   RYRRoajRYYR     ",
     "   Bf   RQQoaajjaYR     ",
     "   Bf  GGEOUEEGcOVb     ",
     "   Bf OGEEEEGLLOUZcm    ",
     "   Bf UULLOGLOOVbclm    ",
     "   Bf  cZVHDDHDHkmmm    ",
     "   Bf   lkkcckckmm  LUp ",
     "   Bf  FBFWBCFJWCJevhpss",
     " MMKZPPWXerFJWXXJFev hss",
     "   LOVervriXeirrWWe Ukss",
     "   ck   GEdrvvvqiqtZnss ",
     "   MM   UVbns VVbnpps   "
    ]
   },
   "raised": {
    "dots": [
     "   ⣰⡄                   ",
     "   ⣿⣿   ⢀⡀       ⣀      ",
     "   ⣿⣿   ⣸⣿⣶⣄⣀⣀⣀⣤⣾⣿⡄     ",
     "   ⣿⣿   ⣿⣿⣿⠻⢿⣿⠿⢾⣿⣿⡇     ",
     "   ⣿⣿  ⢠⣿⣿⣿⣷⣾⣿⣶⣿⣿⣿⣧     ",
     "   ⣿⣿ ⢀⣿⣿⢟⡛⢿⣿⣿⣿⢟⡛⢿⣿⣧    ",
     "   ⣿⣿ ⠘⣿⣿⡈ ⣸⣿⣿⣿⡈ ⣸⣿⡿    ",
     "   ⣿⣿  ⠹⣿⣿⣿⣿⠿⠻⠿⣿⣿⣿⡿⠁    ",
     "   ⣿⣿   ⠈⠙⠻⠿⣿⣿⡿⠿⠟⠉  ⢠⣤⡀ ",
     " ⣀⣀⣿⣿⣀⣀⠠⢶⣶⣌⢿⣿⢿⣿⢯⣾⣿⣶⡄⠈⢿⣷⡀",
     " ⠉⠉⣻⣿⣻⣿⣿⡷⣸⡿⣸⣿⢸⣿⡜⡿⣻⣛⠇ ⣸⣿⡇",
     "   ⢛⡛⠃⠉⠁⠚⢫⣑⣛⣛⣘⣛⡛⣾⣿⣿ ⣴⣿⡿⠁",
     "   ⠾⠇   ⣀⣠⣉⠭⣭⣭⡭⢅⣙⣛⡁⣾⣿⠟⠁ ",
     "        ⠻⠿⠿⠿⠂ ⠺⠿⠿⠿⠃⠈⠁   "
    ],
    "colors": [
     "   Cf                   ",
     "   Bf   RR       R      ",
     "   Bf   RYRRoajRYYR     ",
     "   Bf   RQQoaajjaYR     ",
     "   Bf  GGEOUEEGcOVb     ",
     "   Bf OGEEDEGLLLNZcm    ",
     "   Bf UULD HLOOD klm    ",
     "   Bf  cZVHDDHDHkmmm    ",
     "   Bf   lkkcckckmm  LUp ",
     " MMDeMMCBFWBCFJWCJevhpss",
     " MMPKOTerirFJWXXJFev hss",
     "   VbcvvvriXeirrWWe Ukss",
     "   MM   GEdrvvvqiqtZnss ",
     "        UVbns VVbnpps   "
    ]
   }
  }
 },
 {
  "columns": 18,
  "rows": 10,
  "poses": {
   "still": {
    "dots": [
     "  ⢀⡀              ",
     "  ⣾⡇  ⣴⣤⡀  ⢀⣤⡆    ",
     "  ⣿⡇  ⣿⣿⡿⢿⡿⢿⣿⣷    ",
     "  ⣿⡇ ⣰⣿⣿⣿⣿⣿⣿⣿⣿⡄   ",
     "  ⣿⡇ ⣿⣿⠂⢸⣿⣿⡗ ⣿⡿   ",
     "  ⣿⡇ ⠘⢿⣿⣿⣛⣛⣿⣿⠿⠁   ",
     "  ⣿⡇ ⢀⣤⣌⢭⣽⣭⡍⣥⣤⡀⠸⣷⡀",
     "⠠⠤⢿⣷⣤⣯⣟⣿⢺⣿⣿⣟⢟⣿⠇ ⣿⡇",
     "  ⢺⡟⠛⠋⠁⠲⠭⠭⠭⠭⢿⡿⣡⣾⡿⠁",
     "  ⠘⠃  ⠾⣿⡾⠍⠩⢷⣿⠷⠙⠋  "
    ],
    "colors": [
     "  Cf              ",
     "  Bf  RYR  RYR    ",
     "  Bf  RQjaajaR    ",
     "  Bf GEEOEGUUZk   ",
     "  Bf ULAGLON km   ",
     "  Bf bZVHNHOkmm   ",
     "  Bf CBTITTdIXrVns",
     "MMKUKTXiWJWXFJv ns",
     "  VZirvieirveiVbps",
     "  MM  OZnutbbnhs  "
    ]
   },
   "blink": {
    "dots": [
     "  ⢀⡀              ",
     "  ⣾⡇  ⣴⣤⡀  ⢀⣤⡆    ",
     "  ⣿⡇  ⣿⣿⡿⢿⡿⢿⣿⣷    ",
     "  ⣿⡇ ⣰⣿⣿⣿⣿⣿⣿⣿⣿⡄   ",
     "  ⣿⡇ ⣿⣟⣛⣻⣿⣿⣛⣛⣿⡿   ",
     "  ⣿⡇ ⠘⢿⣿⣿⣛⣛⣿⣿⠿⠁   ",
     "  ⣿⡇ ⢀⣤⣌⢭⣽⣭⡍⣥⣤⡀⠸⣷⡀",
     "⠠⠤⢿⣷⣤⣯⣟⣿⢺⣿⣿⣟⢟⣿⠇ ⣿⡇",
     "  ⢺⡟⠛⠋⠁⠲⠭⠭⠭⠭⢿⡿⣡⣾⡿⠁",
     "  ⠘⠃  ⠾⣿⡾⠍⠩⢷⣿⠷⠙⠋  "
    ],
    "colors": [
     "  Cf              ",
     "  Bf  RYR  RYR    ",
     "  Bf  RQjaajaR    ",
     "  Bf GEEOEGUUZk   ",
     "  Bf ULGGLOUZkm   ",
     "  Bf bZVHNHOkmm   ",
     "  Bf CBTITTdIXrVns",
     "MMKUKTXiWJWXFJv ns",
     "  VZirvieirveiVbps",
     "  MM  OZnutbbnhs  "
    ]
   },
   "happy": {
    "dots": [
     "  ⢀⡀              ",
     "  ⣾⡇  ⣴⣤⡀  ⢀⣤⡆    ",
     "  ⣿⡇  ⣿⣿⡿⢿⡿⢿⣿⣷    ",
     "  ⣿⡇ ⣰⣿⣿⣿⣿⣿⣿⣿⣿⡄   ",
     "  ⣿⡇ ⣿⣟⣡⣙⣿⣿⣋⣌⣻⡿   ",
     "  ⣿⡇ ⠘⢿⣿⣿⣛⣛⣿⣿⠿⠁   ",
     "  ⣿⡇ ⢀⣤⣌⢭⣽⣭⡍⣥⣤⡀⠸⣷⡀",
     "⠠⠤⢿⣷⣤⣯⣟⣿⢺⣿⣿⣟⢟⣿⠇ ⣿⡇",
     "  ⢺⡟⠛⠋⠁⠲⠭⠭⠭⠭⢿⡿⣡⣾⡿⠁",
     "  ⠘⠃  ⠾⣿⡾⠍⠩⢷⣿⠷⠙⠋  "
    ],
    "colors": [
     "  Cf              ",
     "  Bf  RYR  RYR    ",
     "  Bf  RQjaajaR    ",
     "  Bf GEEOEGUUZk   ",
     "  Bf ULLGLOObkm   ",
     "  Bf bZVHNHOkmm   ",
     "  Bf CBTITTdIXrVns",
     "MMKUKTXiWJWXFJv ns",
     "  VZirvieirveiVbps",
     "  MM  OZnutbbnhs  "
    ]
   },
   "dizzy": {
    "dots": [
     "  ⢀⡀              ",
     "  ⣾⡇  ⣴⣤⡀  ⢀⣤⡆    ",
     "  ⣿⡇  ⣿⣿⡿⢿⡿⢿⣿⣷    ",
     "  ⣿⡇ ⣰⣿⣿⣿⣿⣿⣿⣿⣿⡄   ",
     "  ⣿⡇ ⣿⡷⣈⢸⣿⣿⢆⡁⣿⡿   ",
     "  ⣿⡇ ⠘⢿⣿⣿⣛⣛⣿⣿⠿⠁   ",
     "  ⣿⡇ ⢀⣤⣌⢭⣽⣭⡍⣥⣤⡀⠸⣷⡀",
     "⠠⠤⢿⣷⣤⣯⣟⣿⢺⣿⣿⣟⢟⣿⠇ ⣿⡇",
     "  ⢺⡟⠛⠋⠁⠲⠭⠭⠭⠭⢿⡿⣡⣾⡿⠁",
     "  ⠘⠃  ⠾⣿⡾⠍⠩⢷⣿⠷⠙⠋  "
    ],
    "colors": [
     "  Cf              ",
     "  Bf  RYR  RYR    ",
     "  Bf  RQjaajaR    ",
     "  Bf GEEOEGUUZk   ",
     "  Bf ULLGLOUZkm   ",
     "  Bf bZVHNHOkmm   ",
     "  Bf CBTITTdIXrVns",
     "MMKUKTXiWJWXFJv ns",
     "  VZirvieirveiVbps",
     "  MM  OZnutbbnhs  "
    ]
   },
   "raised": {
    "dots": [
     "  ⣰⡄              ",
     "  ⣿⡇  ⣴⣤⡀  ⢀⣤⡆    ",
     "  ⣿⡇  ⣿⣿⡿⢿⡿⢿⣿⣷    ",
     "  ⣿⡇ ⣰⣿⣿⣿⣿⣿⣿⣿⣿⡄   ",
     "  ⣿⡇ ⣿⣿⠂⢸⣿⣿⡗ ⣿⡿   ",
     "  ⣿⡇ ⠘⢿⣿⣿⣛⣛⣿⣿⠿⠁   ",
     "  ⣿⡇ ⢀⣤⣌⢭⣽⣭⡍⣥⣤⡀⠸⣷⡀",
     "⠈⠉⣻⣿⣿⣿⢾⣿⢺⣿⣿⣟⢟⣿⠇ ⣿⡇",
     "  ⢸⡏  ⠉⠲⠭⠭⠭⠭⢿⡿⣡⣾⡿⠁",
     "  ⠈⠁  ⠾⣿⡾⠍⠩⢷⣿⠷⠙⠋  "
    ],
    "colors": [
     "  Cf              ",
     "  Bf  RYR  RYR    ",
     "  Bf  RQjaajaR    ",
     "  Bf GEEOEGUUZk   ",
     "  Bf ULAGLON km   ",
     "  Bf bZVHNHOkmm   ",
     "  Bf CBTITTdIXrVns",
     "MMPPUeriWJWXFJv ns",
     "  cc  vieirveiVbps",
     "  MM  OZnutbbnhs  "
    ]
   }
  }
 },
 {
  "columns": 14,
  "rows": 7,
  "poses": {
   "still": {
    "dots": [
     " ⢀⣄  ⣶⣄⣀⣀⣴⡆   ",
     " ⢸⣿ ⢰⣿⣯⣽⣭⣿⣷   ",
     " ⢸⣿ ⣿⡏⢹⣿⣿⠉⣿⡇  ",
     " ⢸⣿ ⠙⢿⣿⣟⣿⣿⠟⠁  ",
     " ⢸⣿ ⣴⣶⣾⣿⣿⣴⣶⡄⢻⡆",
     "⠈⠩⣿⠿⠿⢚⣽⣟⣿⣹⣿⢁⣼⠇",
     "  ⠇ ⠠⢶⡮⠟⠯⣾⠧⠛⠋ "
    ],
    "colors": [
     " AW  YYjoYY   ",
     " AX LLYLQYZ   ",
     " AX OGGLOUcm  ",
     " AX ZZNONcmm  ",
     " AX FJJITCXvks",
     "MPRUireXiXXqns",
     "  M VUhuqbnhs "
    ]
   },
   "blink": {
    "dots": [
     " ⢀⣄  ⣶⣄⣀⣀⣴⡆   ",
     " ⢸⣿ ⢰⣿⣯⣽⣭⣿⣷   ",
     " ⢸⣿ ⣿⡿⢿⣿⣿⠿⣿⡇  ",
     " ⢸⣿ ⠙⢿⣿⣟⣿⣿⠟⠁  ",
     " ⢸⣿ ⣴⣶⣾⣿⣿⣴⣶⡄⢻⡆",
     "⠈⠩⣿⠿⠿⢚⣽⣟⣿⣹⣿⢁⣼⠇",
     "  ⠇ ⠠⢶⡮⠟⠯⣾⠧⠛⠋ "
    ],
    "colors": [
     " AW  YYjoYY   ",
     " AX LLYLQYZ   ",
     " AX OGGLOUcm  ",
     " AX ZZNONcmm  ",
     " AX FJJITCXvks",
     "MPRUireXiXXqns",
     "  M VUhuqbnhs "
    ]
   },
   "happy": {
    "dots": [
     " ⢀⣄  ⣶⣄⣀⣀⣴⡆   ",
     " ⢸⣿ ⢰⣿⣯⣽⣭⣿⣷   ",
     " ⢸⣿ ⣿⢟⡻⣿⡿⣛⢿⡇  ",
     " ⢸⣿ ⠙⢿⣿⣟⣿⣿⠟⠁  ",
     " ⢸⣿ ⣴⣶⣾⣿⣿⣴⣶⡄⢻⡆",
     "⠈⠩⣿⠿⠿⢚⣽⣟⣿⣹⣿⢁⣼⠇",
     "  ⠇ ⠠⢶⡮⠟⠯⣾⠧⠛⠋ "
    ],
    "colors": [
     " AW  YYjoYY   ",
     " AX LLYLQYZ   ",
     " AX OGGLOVcm  ",
     " AX ZZNONcmm  ",
     " AX FJJITCXvks",
     "MPRUireXiXXqns",
     "  M VUhuqbnhs "
    ]
   },
   "dizzy": {
    "dots": [
     " ⢀⣄  ⣶⣄⣀⣀⣴⡆   ",
     " ⢸⣿ ⢰⣿⣯⣽⣭⣿⣷   ",
     " ⢸⣿ ⣿⡝⢫⣿⣯⠛⣽⡇  ",
     " ⢸⣿ ⠙⢿⣿⣟⣿⣿⠟⠁  ",
     " ⢸⣿ ⣴⣶⣾⣿⣿⣴⣶⡄⢻⡆",
     "⠈⠩⣿⠿⠿⢚⣽⣟⣿⣹⣿⢁⣼⠇",
     "  ⠇ ⠠⢶⡮⠟⠯⣾⠧⠛⠋ "
    ],
    "colors": [
     " AW  YYjoYY   ",
     " AX LLYLQYZ   ",
     " AX OGGLOUcm  ",
     " AX ZZNONcmm  ",
     " AX FJJITCXvks",
     "MPRUireXiXXqns",
     "  M VUhuqbnhs "
    ]
   },
   "raised": {
    "dots": [
     " ⢠⣧  ⣶⣄⣀⣀⣴⡆   ",
     " ⢸⣿ ⢰⣿⣯⣽⣭⣿⣷   ",
     " ⢸⣿ ⣿⡏⢹⣿⣿⠉⣿⡇  ",
     " ⢸⣿ ⠙⢿⣿⣟⣿⣿⠟⠁  ",
     "⢀⣸⣿⣀⣰⢶⣾⣿⣿⣴⣶⡄⢻⡆",
     " ⠐⡿⠛⠛⢛⣽⣟⣿⣹⣿⢁⣼⠇",
     "  ⠁ ⠠⢶⡮⠟⠯⣾⠧⠛⠋ "
    ],
    "colors": [
     " AW  YYjoYY   ",
     " AX LLYLQYZ   ",
     " AX OGGLOUcm  ",
     " AX ZZNONcmm  ",
     "MGTPJFJITCXvks",
     " LVdrreXiXXqns",
     "  M VUhuqbnhs "
    ]
   }
  }
 }
]
