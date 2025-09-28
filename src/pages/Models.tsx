import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { CustomCursor } from "@/components/CustomCursor";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

type ModelItem = {
  id: string;
  title: string;
  category: "3D Design" | "Circuit";
  image: string;
};

const models: ModelItem[] = [
  { id: "bldg-1", title: "Modern Villa", category: "3D Design", image: "https://media.sketchfab.com/models/4958b4ac23eb445aaa6115278676d5df/thumbnails/a4d6498fcccf4fd882a195d0588f327b/6f8325dd78d14933b0ed6cbc4d6c8844.jpeg" },
  { id: "bldg-2", title: "Office Tower", category: "3D Design", image: "https://img.cadnav.com/allimg/160322/cadnav-160322221013.jpg" },
  { id: "bldg-3", title: "Eco House", category: "3D Design", image: "https://static.vecteezy.com/system/resources/previews/055/386/599/non_2x/modern-eco-friendly-house-3d-model-illustration-png.png" },
  { id: "bldg-4", title: "Bridge Concept", category: "3D Design", image: "https://media.sketchfab.com/models/c8f2fd173a1b454a936174280801e8ca/thumbnails/011998ff42194a468eb77d945b661b46/84225e11e0f94d3e8f09d8e72763f6ad.jpeg" },
  { id: "bldg-5", title: "Museum Pavilion", category: "3D Design", image: "https://static.designboom.com/wp-content/uploads/2015/10/VULCAN-largest-3D-printed-architectural-pavilion-BJDW-beijing-design-week-designboom-06.jpg" },
  { id: "bldg-6", title: "Campus Block", category: "3D Design", image: "https://img.pikbest.com/ai/illus_our/20230427/2a68ad79b80a6a6cbfd13c627a780bdc.jpg!w700wp" },
  { id: "ckt-1", title: "LED Blinker", category: "Circuit", image: "https://m.media-amazon.com/images/I/71qM8E7GyjL.jpg" },
  { id: "ckt-2", title: "Amplifier", category: "Circuit", image: "https://www.edusquadz.in/cdn/shop/files/ahuja-dpa-570-mixer-amplifier-front-view.png?v=1729245011" },
  { id: "ckt-3", title: "Power Supply", category: "Circuit", image: "https://shopdelta.eu/obrazki_art/moc_zasilacza_img1_d.jpg" },
  { id: "ckt-4", title: "Oscillator", category: "Circuit", image: "https://www.analog.com/en/_/media/analog/en/design-center/glossary/oscillator-signal-generator.jpg?la=en&rev=8c07e2a9f1e84edca880e2c26163ad1c&sc_lang=en" },
  { id: "ckt-5", title: "Sensor Board", category: "Circuit", image: "https://hackster.imgix.net/uploads/attachments/1344557/image_TJckEAM3bY.png?auto=compress%2Cformat&w=830&h=466.875&fit=min&dpr=2.625" },
  { id: "ckt-6", title: "Motor Driver", category: "Circuit", image: "https://5.imimg.com/data5/SELLER/Default/2023/3/RC/SJ/IK/23669504/l298n-dc-motor-driver-500x500.jpg" },
];

const Models = () => {
  const [category, setCategory] = useState<"all" | "3D Design" | "Circuit">("all");
  const [sort, setSort] = useState<"az" | "za">("az");
  const [shuffledSeed, setShuffledSeed] = useState<number>(0);

  const displayed = useMemo(() => {
    let list = models.slice();
    if (category !== "all") list = list.filter((m) => m.category === category);
    list.sort((a, b) => (sort === "az" ? a.title.localeCompare(b.title) : b.title.localeCompare(a.title)));
    if (shuffledSeed !== 0) {
      const rng = (i: number) => Math.sin(i + shuffledSeed) * 10000;
      list = list.map((item, idx) => ({ item, key: rng(idx) })).sort((a, b) => a.key - b.key).map((x) => x.item);
    }
    return list;
  }, [category, sort, shuffledSeed]);

  return (
    <div className="min-h-screen bg-background text-foreground relative overflow-hidden">
      <CustomCursor />
      <div className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-primary/10 blur-3xl animate-pulse" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-primary/10 blur-3xl animate-pulse" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="mb-10">
          <div className="text-center">
            <h1 className="text-3xl font-bold tracking-tight">Models</h1>
            <p className="mt-2 text-sm text-muted-foreground">Explore 3D building concepts and electric circuit templates. Click any card to simulate.</p>
          </div>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="inline-flex items-center gap-2">
              <Button variant={category === "all" ? "default" : "outline"} size="sm" onClick={() => setCategory("all")}>All</Button>
              <Button variant={category === "3D Design" ? "default" : "outline"} size="sm" onClick={() => setCategory("3D Design")}>3D Designs</Button>
              <Button variant={category === "Circuit" ? "default" : "outline"} size="sm" onClick={() => setCategory("Circuit")}>Circuits</Button>
            </div>
            <div className="flex items-center gap-3">
              <Select value={sort} onValueChange={(v) => setSort(v as "az" | "za")}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Sort" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="az">Title A–Z</SelectItem>
                  <SelectItem value="za">Title Z–A</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="secondary" size="sm" onClick={() => setShuffledSeed((s) => (s + 1) % Number.MAX_SAFE_INTEGER)}>Mix</Button>
            </div>
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {displayed.map((m) => (
            <Link key={m.id} to={`/simulations?id=${m.id}`} className="group">
              <Card className="overflow-hidden border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80 transition-transform duration-300 hover:scale-[1.02] hover:shadow-xl">
                <div className="relative aspect-video overflow-hidden">
                  <img src={m.image} alt={m.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
                  <div className="absolute left-3 top-3"><Badge variant="secondary">{m.category}</Badge></div>
                </div>
                <div className="p-4">
                  <h3 className="text-base font-semibold">{m.title}</h3>
                  <p className="mt-1 text-xs text-muted-foreground">Click to open in simulation workspace</p>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Models;


