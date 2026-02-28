import { useLoaderData, useSearchParams } from "react-router-dom";

type District = { id: string; name: string };
type Regency = { id: string; name: string; districts: District[] };
type Province = { id: string; name: string; regencies: Regency[] };

export default function Home() {
  const provinces = useLoaderData() as Province[];
  const [searchParams, setSearchParams] = useSearchParams();

  const provinceId = searchParams.get("province") || "";
  const regencyId = searchParams.get("regency") || "";
  const districtId = searchParams.get("district") || "";

  const selectedProvince = provinces.find(p => p.id === provinceId);
  const regencies = selectedProvince?.regencies || [];
  const selectedRegency = regencies.find(r => r.id === regencyId);
  const districts = selectedRegency?.districts || [];

  const selectedDistrict = districts.find(d => d.id === districtId);

  const updateParam = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams);

    if (value) params.set(key, value);
    else params.delete(key);

    if (key === "province") {
      params.delete("regency");
      params.delete("district");
    }

    if (key === "regency") {
      params.delete("district");
    }

    setSearchParams(params);
  };

  const resetFilter = () => setSearchParams({});

  return (
  <main className="min-h-screen bg-[#F6F8FB] flex">

    {/* ===== SIDEBAR ===== */}
    <aside className="w-80 bg-white border-r border-gray-200 p-6">

      <div className="flex items-center gap-2 mb-10">
        <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 text-sm font-bold">
          🌐
        </div>
        <h1 className="font-semibold text-gray-800">
          Frontend Assessment
        </h1>
      </div>

      <div className="text-xs text-gray-400 font-semibold tracking-wider mb-6">
        FILTER WILAYAH
      </div>

      <div className="space-y-5">

        {/* PROVINSI */}
        <div>
          <label className="text-xs text-gray-500 font-medium block mb-2">
            PROVINSI
          </label>
          <select
            value={provinceId}
            onChange={e => updateParam("province", e.target.value)}
            className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Pilih Provinsi</option>
            {provinces.map(p => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
          </select>
        </div>

        {/* KOTA */}
        <div>
          <label className="text-xs text-gray-500 font-medium block mb-2">
            KOTA / KABUPATEN
          </label>
          <select
            value={regencyId}
            disabled={!provinceId}
            onChange={e => updateParam("regency", e.target.value)}
            className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm disabled:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Pilih Kota</option>
            {regencies.map(r => (
              <option key={r.id} value={r.id}>{r.name}</option>
            ))}
          </select>
        </div>

        {/* KECAMATAN */}
        <div>
          <label className="text-xs text-gray-500 font-medium block mb-2">
            KECAMATAN
          </label>
          <select
            value={districtId}
            disabled={!regencyId}
            onChange={e => updateParam("district", e.target.value)}
            className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm disabled:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Pilih Kecamatan</option>
            {districts.map(d => (
              <option key={d.id} value={d.id}>{d.name}</option>
            ))}
          </select>
        </div>

        <button
          onClick={resetFilter}
          className="w-full mt-4 border border-blue-500 text-blue-600 rounded-lg py-3 text-sm font-medium hover:bg-blue-50 transition"
        >
          RESET
        </button>

      </div>
    </aside>



    {/* ===== RIGHT SIDE (NAVBAR + CONTENT) ===== */}
    <div className="flex-1 flex flex-col">

      {/* NAVBAR (Hanya Area Kanan) */}
      <nav className="h-16 bg-white border-b border-gray-200 flex items-center px-8">

        <div className="text-sm font-medium text-gray-400 flex items-center">

          <span
            onClick={resetFilter}
            className="hover:text-gray-600 cursor-pointer"
          >
            Indonesia
          </span>

          {selectedProvince && (
            <>
              <span className="mx-2 text-gray-300">›</span>
              <span
                onClick={() => updateParam("province", selectedProvince.id)}
                className="hover:text-gray-600 cursor-pointer"
              >
                {selectedProvince.name}
              </span>
            </>
          )}

          {selectedRegency && (
            <>
              <span className="mx-2 text-gray-300">›</span>
              <span
                onClick={() => updateParam("regency", selectedRegency.id)}
                className="hover:text-gray-600 cursor-pointer"
              >
                {selectedRegency.name}
              </span>
            </>
          )}

          {selectedDistrict && (
            <>
              <span className="mx-2 text-gray-300">›</span>
              <span className="text-blue-600 font-semibold">
                {selectedDistrict.name}
              </span>
            </>
          )}

        </div>
      </nav>


      {/* CONTENT */}
      <section className="flex-1 flex items-center justify-center text-center px-8">

        <div className="space-y-16">

          <div>
            <div className="text-xs tracking-widest text-blue-500 font-semibold mb-4">
              PROVINSI
            </div>
            <h1 className="text-6xl font-bold text-gray-800">
              {selectedProvince?.name || "-"}
            </h1>
          </div>

          {selectedRegency && (
            <div>
              <div className="text-xs tracking-widest text-blue-500 font-semibold mb-4">
                KOTA / KABUPATEN
              </div>
              <h2 className="text-5xl font-semibold text-gray-800">
                {selectedRegency.name}
              </h2>
            </div>
          )}

          {selectedDistrict && (
            <div>
              <div className="text-xs tracking-widest text-blue-500 font-semibold mb-4">
                KECAMATAN
              </div>
              <h3 className="text-4xl font-semibold text-gray-800">
                {selectedDistrict.name}
              </h3>
            </div>
          )}

        </div>

      </section>

    </div>
  </main>
);
}