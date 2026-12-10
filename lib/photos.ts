/**
 * Conceptual infrastructure photography — all free under the Unsplash License
 * (verified on each photo page, not Unsplash+). Served from Unsplash's CDN.
 * None of these depict ZenG USA facilities.
 */
export type Photo = { id: string; alt: string; credit: string; page: string };

export const PHOTOS = {
  aisle: { id: "photo-1780034766228-3fd70d9463c3", alt: "Equipment rack with colorful network wiring", credit: "Raymond Sime", page: "UEx6fTODHzI" },
  chip: { id: "photo-1782330301019-5fc4ab9710a7", alt: "Circuit board with a central processing unit", credit: "Brecht Corbeel", page: "IVK7sioAQ3Q" },
  hall: { id: "photo-1561233835-f937539b95b9", alt: "Rows of servers glowing with blue status lights", credit: "Krzysztof Kowalik", page: "KiH2-tdGQRY" },
  rack: { id: "photo-1680691257251-5fead813b73e", alt: "Network switch with blue and orange patch cables", credit: "Dimitri Karastelev", page: "pl6My-v7gnE" },
  board: { id: "photo-1765256931521-0f843b7b3100", alt: "Green circuit board with components", credit: "Albert Stoynov", page: "sLokLHv-aH0" },
  corridor: { id: "photo-1580106815433-a5b1d1d53d85", alt: "Data hall corridor between server rows", credit: "Paul Hanaoka", page: "s0XabTAKvak" },
  aerial: { id: "photo-1715026323215-a2dbb71272f6", alt: "Aerial view of a large industrial building", credit: "Geoffrey Moffett", page: "N9pLLb_M8DQ" },
  cable: { id: "photo-1702822903696-4d5756ba5726", alt: "Rack of multicolored network cabling", credit: "Ronald Crow", page: "Fps_LQw429c" },
  array: { id: "photo-1717386255950-f7fbe05eb6c0", alt: "Bundled cables connected across a server rack", credit: "Homa Appliances", page: "aG7obD4_EVI" },
  floor: { id: "photo-1564457461758-8ff96e439e83", alt: "Server room with network cabinets", credit: "Taylor Vick", page: "aWslrFhs1w4" },
  lab: { id: "photo-1602052577122-f73b9710adba", alt: "Laboratory workbench with analytical equipment", credit: "Trnava University", page: "_9xRHrMOjeg" },
  tower: { id: "photo-1554469384-e58fac16e23a", alt: "Low-angle view of a glass office tower", credit: "Harry Shelton", page: "pPxhM0CRzl4" },
  substation: { id: "photo-1509390144018-eeaf65052242", alt: "Electrical transformer in a power substation", credit: "American Public Power Association", page: "VuR4oHZ3ucc" },
  cooling: { id: "photo-1760904730891-8a63cde68d3b", alt: "Industrial cooling fans on a rooftop", credit: "Arno Senoner", page: "cU_hS2TlDZI" },
  fiber: { id: "photo-1594915440248-1e419eba6611", alt: "Fiber optic cables connected to a network switch", credit: "Kirill Sh", page: "eVWWr6nmDf8" },
  city: { id: "photo-1561488111-5d800fd56b8a", alt: "City skyline over the water at dusk", credit: "Clément Falize", page: "9uNFBOXBEBc" },
  robot: { id: "photo-1606206873764-fd15e242df52", alt: "Industrial robotic arm in a blue-lit facility", credit: "Testalize.me", page: "9xHsWmh3m_4" },
  glow: { id: "photo-1776052823208-b9d3df048e34", alt: "Blue fiber optic strands glowing with bokeh", credit: "Kashish Lamba", page: "DGwunSOMMbk" },
  vMotherboard: { id: "photo-1758159234965-9d259875cf35", alt: "Motherboard with colorful components", credit: "KC Shum", page: "KkaLqA-5XII" },
  vSolar: { id: "photo-1509391366360-2e959784a276", alt: "Solar panels on a green field under a blue sky", credit: "American Public Power Association", page: "513dBrMJ_5w" },
  vFans: { id: "photo-1782094673136-5198a372980c", alt: "Server cooling fans lit in vivid color", credit: "Winston Chen", page: "iZe21DzHnUg" },
  vCables: { id: "photo-1517373116369-9bdb8cdc9f62", alt: "Bundles of colorful patch cables", credit: "John Barkiple", page: "l090uFWoPaI" },
  vTurbine: { id: "photo-1577759037353-b093315403c1", alt: "Wind turbine against a bright blue sky", credit: "Bruno Figueiredo", page: "KAXSflHqAl0" },
  vWires: { id: "photo-1761507320645-b11a00bfcc34", alt: "Colorful bundle of wires on a light background", credit: "Kier in Sight Archives", page: "Sbxf5Dbyerk" },
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof PHOTOS;

/** Photos stored locally under public/images (see components/about/ASSETS.md), credited alongside PHOTOS. */
const LOCAL_CREDITS = ["Joshua Sortino", "Taylor Vick", "Arno Senoner", "Brecht Corbeel"];

export const photoSrc = (key: PhotoKey, w: number, h?: number) =>
  `https://images.unsplash.com/${PHOTOS[key].id}?auto=format&fit=crop&w=${w}${h ? `&h=${h}` : ""}&q=72`;

/** Every distinct photographer, for the footer credit line. */
export const PHOTO_CREDITS = Array.from(new Set([...Object.values(PHOTOS).map((p) => p.credit), ...LOCAL_CREDITS]));
