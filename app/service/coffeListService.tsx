type OverpassTags = {
  name?: string;
  "addr:street"?: string;
  "addr:housenumber"?: string;
  "addr:city"?: string;
  "addr:postcode"?: string;
  opening_hours?: string;
  internet_access?: string;
  outdoor_seating?: string;
};

type OverpassElement = {
  id: number;
  lat: number;
  lon: number;
  tags?: OverpassTags;
};

type OverpassResponse = {
  elements: OverpassElement[];
};

type City = "Surabaya" | "Malang" | "Jakarta" | "Bandung";

const cityMap: Record<City, string> = {
  Surabaya: "-7.35,112.65,-7.20,112.85",
  Malang: "-8.05,112.55,-7.90,112.75",
  Jakarta: "-6.30,106.70,-6.10,106.90",
  Bandung: "-6.95,107.55,-6.80,107.75",
};

export interface Coffee {
  id: number;
  name: string;
  lat: number;
  lon: number;
  address: string;
  opening_hours?: string;
  wifi: boolean;
  outdoor: boolean;
  indoor: boolean;
  score: number;
}

export async function getCoffeeList(city: City = "Surabaya"): Promise<Coffee[]> {
  const bbox = cityMap[city];

  const query = `
  [out:json][timeout:25];
  node["amenity"="cafe"]["name"](${bbox});
  out 100;
  `;

  const url =
    process.env.OVERPASS_URL ||
    "https://overpass.kumi.systems/api/interpreter";

  try {
    const res = await fetch(url, {
      method: "POST",
      body: query,
      headers: { "Content-Type": "text/plain" },
    });

    const data: OverpassResponse = await res.json();

    const cafes: Coffee[] = data.elements
      .filter((item) => item.tags?.name)
      .map((item) => {
        const tags = item.tags ?? {};

        const address = [
          tags["addr:street"],
          tags["addr:housenumber"],
          tags["addr:city"],
          tags["addr:postcode"],
        ]
          .filter(Boolean)
          .join(", ");

        const wifi = tags.internet_access === "yes";
        const outdoor = tags.outdoor_seating === "yes";
        const indoor = true;

        let score = 0;
        if (wifi) score += 2;
        if (outdoor) score += 2;
        if (tags.opening_hours) score += 1;
        if (address) score += 1;

        return {
          id: item.id,
          name: tags.name!, // aman karena sudah difilter
          lat: item.lat,
          lon: item.lon,
          address: address || "Alamat tidak tersedia",
          opening_hours: tags.opening_hours || "08:00 - 22:00",
          wifi,
          outdoor,
          indoor,
          score,
        };
      });

    const sorted = cafes.sort((a, b) => b.score - a.score);

    return sorted.slice(0, 20);
  } catch (error) {
    console.error(error);
    return [];
  }
}