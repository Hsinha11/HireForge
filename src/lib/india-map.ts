// Simplified India outline derived from Natural Earth 1:110m public-domain data.
// Coordinates are projected equirectangular (cos 22.5°) into a 320×326 viewBox.

export const INDIA_MAP_WIDTH = 320;
export const INDIA_MAP_HEIGHT = 326;

export const INDIA_MAP_PATH = "M307.2 91.3 L308.0 95.4 L304.4 97.5 L305.3 104.2 L298.0 102.2 L284.9 109.8 L285.2 116.1 L279.6 125.3 L279.1 130.6 L274.6 139.6 L266.7 137.1 L266.3 148.5 L264.0 152.2 L265.1 156.9 L260.1 159.5 L254.8 142.1 L252.0 142.1 L250.3 149.1 L244.8 143.4 L247.9 137.2 L252.4 136.6 L257.1 127.3 L251.3 125.4 L241.9 125.6 L232.2 124.1 L231.3 116.5 L226.5 115.9 L218.5 111.2 L214.9 118.6 L222.2 124.4 L215.9 128.5 L213.6 132.5 L219.9 135.4 L218.1 142.0 L221.6 150.3 L223.2 159.3 L221.8 163.3 L214.9 163.2 L202.4 165.5 L203.0 173.7 L197.6 180.2 L183.0 187.6 L171.7 200.5 L164.0 207.4 L154.0 214.6 L153.9 219.6 L148.9 222.3 L139.8 226.2 L135.0 226.8 L132.0 235.2 L134.1 249.4 L134.6 258.5 L130.4 268.9 L130.3 287.6 L125.1 288.1 L120.5 296.5 L123.5 300.1 L114.3 303.2 L110.9 310.6 L106.8 313.8 L97.2 303.5 L92.6 288.2 L88.7 277.1 L85.1 272.0 L79.7 261.4 L77.2 247.7 L75.5 240.9 L66.3 225.8 L62.1 204.6 L59.0 190.5 L59.1 177.3 L57.1 167.0 L42.4 173.5 L35.2 172.2 L22.0 158.9 L26.9 155.0 L23.9 150.7 L12.0 141.4 L18.7 134.1 L41.0 134.1 L39.0 124.7 L33.3 119.1 L32.2 110.7 L25.5 105.8 L36.7 94.3 L48.5 95.1 L59.1 83.6 L65.4 72.5 L75.2 61.5 L75.1 53.7 L83.7 47.3 L75.6 41.9 L72.0 34.5 L68.4 24.9 L73.4 20.2 L88.8 22.8 L100.1 21.2 L109.8 12.0 L120.7 24.8 L119.7 33.8 L123.7 39.4 L123.4 45.0 L116.1 43.5 L119.0 55.6 L128.9 62.6 L143.0 70.2 L136.6 75.2 L132.6 85.4 L142.5 89.6 L152.0 95.0 L165.2 101.1 L179.1 102.5 L184.9 108.1 L192.8 109.2 L204.9 111.7 L213.4 111.5 L214.5 107.2 L213.2 100.2 L214.0 95.5 L220.2 93.2 L221.0 101.8 L221.2 104.0 L230.4 108.2 L236.8 106.5 L245.4 107.2 L253.6 106.9 L254.3 100.2 L250.2 96.7 L258.4 95.3 L267.6 87.1 L279.3 80.1 L287.8 82.8 L295.0 78.2 L299.7 85.0 L296.3 89.6 L307.2 91.3 Z";

export type CityPin = {
  name: string;
  x: number;
  y: number;
  aliases: string[];
};

export const INDIA_CITY_PINS: CityPin[] = [
  { name: "Bengaluru", x: 107.4, y: 258.9, aliases: ["bengaluru", "bangalore"] },
  { name: "Chennai", x: 134.5, y: 257.7, aliases: ["chennai", "madras"] },
  { name: "Hyderabad", x: 116.4, y: 210.5, aliases: ["hyderabad", "secunderabad"] },
  { name: "Mumbai", x: 52.0, y: 185.5, aliases: ["mumbai", "navi mumbai", "thane"] },
  { name: "Pune", x: 81.0, y: 203.0, aliases: ["pune"] },
  { name: "Delhi", x: 103.5, y: 87.4, aliases: ["delhi", "new delhi", "gurugram", "gurgaon", "noida", "faridabad"] },
  { name: "Kolkata", x: 216.5, y: 153.7, aliases: ["kolkata", "calcutta"] },
  { name: "Ahmedabad", x: 56.5, y: 148.7, aliases: ["ahmedabad", "gandhinagar"] },
  { name: "Jaipur", x: 89.1, y: 106.1, aliases: ["jaipur"] },
  { name: "Kochi", x: 93.9, y: 292.2, aliases: ["kochi", "cochin", "ernakulam"] },
];
