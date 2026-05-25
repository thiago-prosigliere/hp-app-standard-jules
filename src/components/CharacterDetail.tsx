import { useEffect, useState } from "react";
import { useParams, useRouter } from "@tanstack/react-router";

export function CharacterDetail() {
  const params: any = useParams({ strict: false });
  const id = params.characterId;
  const router = useRouter();

  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState<any>(null);

  useEffect(() => {
    setLoading(true);
    fetch(`${import.meta.env.VITE_HARRY_POTTER_API_URL}/character/${id}`)
      .then((r) => r.json())
      .then((d) => {
        console.log("got character", d)
        if (d && d.length > 0) {
          setData(d[0])
        } else {
          setData(null)
        }
        setLoading(false);
      })
      .catch((e) => {
        setErr(e)
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <div style={{ display: "flex", justifyContent: "center", padding: 60 }}>
        <div className="animate-spin text-2xl">⍥</div>
      </div>
    );
  }

  if (err) {
    return <div className="p-6 text-red-400">Something went wrong.</div>;
  }

  if (!data) {
    return (
      <div className="p-6 text-center">
        <p className="text-gray-300">Character not found</p>
        <button
          className="mt-4 rounded bg-blue-600 px-4 py-2 text-white"
          onClick={() => router.history.back()}
        >
          Go Back
        </button>
      </div>
    );
  }

  // format date helper
  function fmtDate(d: string) {
    if (!d) return "-";
    var parts = d.split("-");
    if (parts.length !== 3) return d;
    return parts[0] + "/" + parts[1] + "/" + parts[2];
  }

  return (
    <div className="mx-auto max-w-4xl p-6 text-gray-100">
      <button
        onClick={() => router.history.back()}
        className="mb-4 rounded bg-gray-700 px-3 py-1 text-sm text-white hover:bg-gray-600"
      >
        ← Back
      </button>

      <div className="flex gap-6">
        <img
          src={data.image}
          alt={data.name}
          style={{ width: 240, height: 320, objectFit: "cover", borderRadius: 12 }}
        />
        <div>
          <h1 className="text-3xl font-bold text-blue-200">{data.name}</h1>
          <p className="text-gray-400">{data.house}</p>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="rounded-lg bg-gray-800 p-4">
          <h3 className="mb-2 text-lg font-semibold text-blue-300">Basic Information</h3>
          <div className="grid grid-cols-2 gap-2 text-sm">
            <div>Species:</div><div>{data.species || "-"}</div>
            <div>Gender:</div><div>{data.gender || "-"}</div>
            <div>Date of Birth:</div><div>{fmtDate(data.dateOfBirth)}</div>
            <div>Ancestry:</div><div>{data.ancestry || "-"}</div>
            <div>Eye Color:</div><div>{data.eyeColour || "-"}</div>
            <div>Hair Color:</div><div>{data.hairColour || "-"}</div>
          </div>
        </div>

        <div className="rounded-lg bg-gray-800 p-4">
          <h3 className="mb-2 text-lg font-semibold text-blue-300">Magical Information</h3>
          <div className="grid grid-cols-2 gap-2 text-sm">
            <div>Wizard:</div><div>{data.wizard ? "Yes" : "No"}</div>
            <div>Patronus:</div><div>{data.patronus || "-"}</div>
          </div>
        </div>

        <div className="rounded-lg bg-gray-800 p-4">
          <h3 className="mb-2 text-lg font-semibold text-blue-300">Hogwarts</h3>
          <div className="grid grid-cols-2 gap-2 text-sm">
            <div>Student:</div><div>{data.hogwartsStudent ? "Yes" : "No"}</div>
            <div>Staff:</div><div>{data.hogwartsStaff ? "Yes" : "No"}</div>
          </div>
        </div>

        <div className="rounded-lg bg-gray-800 p-4">
          <h3 className="mb-2 text-lg font-semibold text-blue-300">Portrayed By</h3>
          <div className="text-sm">
            <div>{data.actor || "-"}</div>
            {data.alternate_actors && data.alternate_actors.length > 0 && (
              <div className="mt-1 text-gray-400">
                Also: {data.alternate_actors.join(", ")}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
