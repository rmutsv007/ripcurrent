const SWAN_STATION_URL = 'https://api-v3.thaiwater.net/api/v1/thaiwater30/public/swan_station';
const CACHE_KEY = 'hydrogis:swan-stations';
const CACHE_TTL_MS = 10 * 60 * 1000;
const RATE_LIMIT_DELAY_MS = 5 * 60 * 1000;

// Fallback static list of ThaiWater SWAN wave stations (used automatically if ThaiWater returns HTTP 429 or is unreachable)
const FALLBACK_SWAN_RESPONSE = {
  result: 'OK',
  data: [
  {
    "id": 25,
    "swan_name": {
      "en": "KoTarutao",
      "th": "เกาะตะรุเตา สตูล"
    },
    "swan_lat": "6.704000",
    "swan_long": "99.595000"
  },
  {
    "id": 2,
    "swan_name": {
      "en": "MaeKlong",
      "th": "แม่กลอง สมุทรสงคราม"
    },
    "swan_lat": "13.325000",
    "swan_long": "100.056000"
  },
  {
    "id": 1,
    "swan_name": {
      "en": "Chaophraya",
      "th": "เจ้าพระยา"
    },
    "swan_lat": "13.472000",
    "swan_long": "100.604000"
  },
  {
    "id": 3,
    "swan_name": {
      "en": "ThaChin",
      "th": "ท่าจีน สมุทรสาคร"
    },
    "swan_lat": "13.445000",
    "swan_long": "100.302000"
  },
  {
    "id": 4,
    "swan_name": {
      "en": "Bangpakong",
      "th": "บางปะกง ฉะเชิงเทรา"
    },
    "swan_lat": "13.432000",
    "swan_long": "100.926000"
  },
  {
    "id": 5,
    "swan_name": {
      "en": "KoChang",
      "th": "เกาะช้าง ตราด"
    },
    "swan_lat": "12.080000",
    "swan_long": "102.232000"
  },
  {
    "id": 6,
    "swan_name": {
      "en": "LaemSing",
      "th": "แหลมสิงห์ จันทบุรี"
    },
    "swan_lat": "12.463400",
    "swan_long": "101.961400"
  },
  {
    "id": 8,
    "swan_name": {
      "en": "Sattahip",
      "th": "สัตหีบ ชลบุรี"
    },
    "swan_lat": "12.615000",
    "swan_long": "101.006000"
  },
  {
    "id": 9,
    "swan_name": {
      "en": "Pattaya",
      "th": "พัทยา ชลบุรี"
    },
    "swan_lat": "12.871000",
    "swan_long": "100.844000"
  },
  {
    "id": 10,
    "swan_name": {
      "en": "ChaAm",
      "th": "ชะอำ เพชรบุรี"
    },
    "swan_lat": "12.813000",
    "swan_long": "100.045000"
  },
  {
    "id": 13,
    "swan_name": {
      "en": "KoMattapon",
      "th": "เกาะมัตโพน ชุมพร"
    },
    "swan_lat": "10.443000",
    "swan_long": "99.324000"
  },
  {
    "id": 14,
    "swan_name": {
      "en": "KoPrap",
      "th": "เกาะปราบ สุราษฎร์ธานี"
    },
    "swan_lat": "9.265200",
    "swan_long": "99.434400"
  },
  {
    "id": 15,
    "swan_name": {
      "en": "KoSamui",
      "th": "เกาะสมุย สุราษฎร์ธานี"
    },
    "swan_lat": "9.516000",
    "swan_long": "100.104000"
  },
  {
    "id": 17,
    "swan_name": {
      "en": "Songkhla",
      "th": "สงขลา"
    },
    "swan_lat": "7.236000",
    "swan_long": "100.629000"
  },
  {
    "id": 19,
    "swan_name": {
      "en": "Bangnara",
      "th": "บางนรา นราธิวาส"
    },
    "swan_lat": "6.472000",
    "swan_long": "101.849000"
  },
  {
    "id": 21,
    "swan_name": {
      "en": "Tublamu",
      "th": "ทับละมุ พังงา"
    },
    "swan_lat": "8.610000",
    "swan_long": "98.198000"
  },
  {
    "id": 22,
    "swan_name": {
      "en": "Phuket",
      "th": "ภูเก็ต"
    },
    "swan_lat": "7.766000",
    "swan_long": "98.437000"
  },
  {
    "id": 23,
    "swan_name": {
      "en": "KoLanta",
      "th": "เกาะลันตา กระบี่"
    },
    "swan_lat": "7.597000",
    "swan_long": "98.994000"
  },
  {
    "id": 16,
    "swan_name": {
      "en": "Pakpanang",
      "th": "ปากพนัง นครศรีธรรมราช"
    },
    "swan_lat": "8.351000",
    "swan_long": "100.297000"
  },
  {
    "id": 20,
    "swan_name": {
      "en": "Kuraburi",
      "th": "คุระบุรี พังงา"
    },
    "swan_lat": "9.304000",
    "swan_long": "98.332000"
  },
  {
    "id": 24,
    "swan_name": {
      "en": "Kantang",
      "th": "กันตัง ตรัง"
    },
    "swan_lat": "7.299000",
    "swan_long": "99.344000"
  },
  {
    "id": 12,
    "swan_name": {
      "en": "KoLak",
      "th": "เกาะหลัก ประจวบคีรีขันธ์"
    },
    "swan_lat": "11.805000",
    "swan_long": "99.844000"
  },
  {
    "id": 7,
    "swan_name": {
      "en": "Klaeng",
      "th": "แกลง ระยอง"
    },
    "swan_lat": "12.655000",
    "swan_long": "101.718000"
  },
  {
    "id": 11,
    "swan_name": {
      "en": "HuaHin",
      "th": "หัวหิน ประจวบคีรีขันธ์"
    },
    "swan_lat": "12.576000",
    "swan_long": "100.004000"
  },
  {
    "id": 18,
    "swan_name": {
      "en": "LaemPho",
      "th": "แหลมโพธิ์ ปัตตานี"
    },
    "swan_lat": "6.998000",
    "swan_long": "101.282000"
  },
  {
    "id": 26,
    "swan_name": {
      "en": "Trat",
      "th": "ตราด ตราด"
    },
    "swan_lat": "12.082000",
    "swan_long": "102.475000"
  },
  {
    "id": 27,
    "swan_name": {
      "en": "Ranot",
      "th": "ระโนด สงขลา"
    },
    "swan_lat": "7.874000",
    "swan_long": "100.395000"
  },
  {
    "id": 28,
    "swan_name": {
      "en": "KhlongKhon",
      "th": "คลองโคน สมุทรสงคราม"
    },
    "swan_lat": "13.262600",
    "swan_long": "100.026200"
  },
  {
    "id": 29,
    "swan_name": {
      "en": "HaadSomboon",
      "th": "หาดสมบูรณ์ สุราษฎร์ธานี"
    },
    "swan_lat": "9.532100",
    "swan_long": "99.275300"
  },
  {
    "id": 30,
    "swan_name": {
      "en": "PakNakhon",
      "th": "ปากนคร นครศรีธรรมราช"
    },
    "swan_lat": "8.591700",
    "swan_long": "100.077400"
  },
  {
    "id": 31,
    "swan_name": {
      "en": "PakTrae",
      "th": "ปากแตระ สงขลา"
    },
    "swan_lat": "7.789600",
    "swan_long": "100.412900"
  }
],
};

let memoryCache = null;
let inFlightRequest = null;

function readCache() {
  try {
    const stored = typeof window === 'undefined' ? null : window.sessionStorage.getItem(CACHE_KEY);
    if (stored) {
      const cache = JSON.parse(stored);
      if (cache && typeof cache === 'object') {
        memoryCache = cache;
      }
    }
  } catch (error) {
    console.warn('Unable to read cached ThaiWater wave stations:', error);
  }
  return memoryCache;
}

function writeCache(cache) {
  memoryCache = cache;
  try {
    if (typeof window !== 'undefined') {
      window.sessionStorage.setItem(CACHE_KEY, JSON.stringify(cache));
    }
  } catch (error) {
    console.warn('Unable to cache ThaiWater wave stations:', error);
  }
}

function getStationList(data) {
  const stations = Array.isArray(data) ? data : data?.data || data?.swan_station;
  if (!Array.isArray(stations)) {
    throw new Error('Unexpected ThaiWater station response');
  }
  return stations;
}

function getRetryAfterMs(response, now) {
  const retryAfter = response.headers?.get?.('Retry-After');
  if (retryAfter) {
    const seconds = Number(retryAfter);
    if (Number.isFinite(seconds)) return now + Math.max(0, seconds) * 1000;
    const retryAt = Date.parse(retryAfter);
    if (Number.isFinite(retryAt)) return Math.max(now, retryAt);
  }
  return now + RATE_LIMIT_DELAY_MS;
}

export function fetchSwanStations() {
  const now = Date.now();
  const cache = readCache();

  if (cache?.data !== undefined && now - cache.fetchedAt < CACHE_TTL_MS) {
    return Promise.resolve(cache.data);
  }
  if (cache?.retryAfter > now) {
    return Promise.resolve(cache.data !== undefined ? cache.data : FALLBACK_SWAN_RESPONSE);
  }
  if (inFlightRequest) return inFlightRequest;

  inFlightRequest = (async () => {
    try {
      const response = await fetch(SWAN_STATION_URL);
      if (!response.ok) {
        if (response.status === 429) {
          writeCache({
            ...cache,
            retryAfter: getRetryAfterMs(response, Date.now()),
          });
        }
        throw new Error(`ThaiWater response status: ${response.status}`);
      }

      const data = await response.json();
      getStationList(data);
      writeCache({ data, fetchedAt: Date.now(), retryAfter: 0 });
      return data;
    } catch (error) {
      if (cache?.data !== undefined) {
        console.warn('ThaiWater wave station request failed; using cached data:', error);
        return cache.data;
      }
      console.warn('ThaiWater wave station request failed; using built-in fallback stations:', error);
      return FALLBACK_SWAN_RESPONSE;
    } finally {
      inFlightRequest = null;
    }
  })();

  return inFlightRequest;
}

export function getSwanStationList(data) {
  return getStationList(data);
}
