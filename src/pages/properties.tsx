import { Link } from "react-router-dom";
import { motion, AnimatePresence, type Variants } from "motion/react";
import { MapPin, ArrowRight, Images } from "lucide-react";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import { STATUS_STYLES } from "../data/lots";
import { usePublicListings } from "../hooks/use-public-listings";
import modernHomePoolAerial from "../assets/homes/modern-home-pool-aerial.webp";
import lakeviewCottageAerial from "../assets/homes/lakeview-cottage-aerial.webp";
import modernHomePoolDeck from "../assets/homes/modern-home-pool-deck.webp";
import stoneDeckHome from "../assets/homes/stone-deck-home.webp";
import modernWalkoutHome from "../assets/homes/modern-walkout-home.webp";

const CINEMATIC_EASE = [0.16, 1, 0.3, 1] as const;

// The first home is the feature image: it fills two columns and two rows on desktop.
const FINISHED_HOMES = [
  {
    src: modernHomePoolAerial,
    alt: "Aerial view of a modern two-story home with a pool, covered patio and stacked stone retaining walls",
  },
  {
    src: lakeviewCottageAerial,
    alt: "Gray metal-roof cottage with Table Rock Lake and autumn hills behind it",
  },
  {
    src: modernHomePoolDeck,
    alt: "Cable-rail upper deck over a cedar-post covered patio beside the pool",
  },
  {
    src: stoneDeckHome,
    alt: "Green board-and-batten home with a stone chimney, long wooden deck and terraced lawn",
  },
  {
    src: modernWalkoutHome,
    alt: "Modern two-story home with a covered balcony and walkout lower level among autumn trees",
  },
];

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const cardItem: Variants = {
  hidden: { opacity: 0, y: 32, filter: "blur(8px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.8, ease: CINEMATIC_EASE },
  },
  exit: {
    opacity: 0,
    y: 16,
    transition: { duration: 0.3, ease: CINEMATIC_EASE },
  },
};

export default function Properties() {
  const { listings } = usePublicListings();

  return (
    <>
      <Navbar />

      {/* Page header */}
      <section className="bg-[#FAF7F1] px-6 py-16 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.8, ease: CINEMATIC_EASE }}
          className="mx-auto max-w-3xl text-center"
        >
          <h1 className="font-headline text-4xl font-semibold text-neutral-700 sm:text-5xl">
            Our Properties
          </h1>
          <p className="mt-4 font-body text-base text-neutral-700/80">
            Lots are ready to build now, part of a fourteen-lot gated
            community set on twenty acres and 1,250 feet of Table Rock Lake
            shoreline.
          </p>
        </motion.div>
      </section>

      {/* Lot grid - Refactored for Premium Layout */}
      <section className="bg-white px-6 py-20 lg:px-8">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="mx-auto flex max-w-6xl flex-col gap-24 lg:gap-32"
        >
          <AnimatePresence mode="popLayout">
            {listings.length === 0 ? (
              <motion.p
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-center font-body text-[15px] text-neutral-700/70"
              >
                No lots are listed right now. Please check back soon.
              </motion.p>
            ) : (
              listings.map((lot, index) => (
                <motion.div
                  key={lot.id}
                  layout
                  variants={cardItem}
                  exit="exit"
                  className={`group flex flex-col items-center gap-10 lg:gap-16 ${index % 2 === 1 ? "md:flex-row-reverse" : "md:flex-row"
                    }`}
                >
                  {/* Expansive Image Side */}
                  <div className="relative h-[350px] w-full overflow-hidden rounded-2xl md:h-[500px] md:w-3/5">
                    <img loading="lazy" decoding="async"
                      src={lot.image}
                      alt={
                        lot.isPlaceholderImage
                          ? "Example home built at Ledge Rock"
                          : `${lot.name} at Ledge Rock at Cricket Creek`
                      }
                      className="h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                    />
                    <span
                      className={`absolute left-4 top-4 rounded-full px-4 py-1.5 font-body text-xs font-semibold uppercase tracking-widest backdrop-blur-md ${STATUS_STYLES[lot.status]}`}
                    >
                      {lot.status}
                    </span>
                    {lot.gallery.length > 1 && !lot.isPlaceholderImage && (
                      <span className="absolute bottom-4 right-4 flex items-center gap-1.5 rounded-full bg-black/60 px-3 py-1.5 font-body text-xs font-medium text-white backdrop-blur-md">
                        <Images className="h-3.5 w-3.5" />
                        {lot.gallery.length} photos
                      </span>
                    )}
                    {lot.isPlaceholderImage && (
                      <span className="absolute bottom-4 left-4 rounded-full bg-black/60 px-4 py-1.5 font-body text-xs text-white backdrop-blur-md">
                        Example home &mdash; photography coming soon
                      </span>
                    )}
                  </div>

                  {/* Refined Content Side */}
                  <div className="flex w-full flex-col md:w-2/5">
                    <div className="mb-4 flex items-center gap-2 font-body text-xs font-semibold uppercase tracking-widest text-neutral-400">
                      <MapPin className="h-4 w-4 shrink-0" />
                      {lot.lotId ? "Ledge Rock at Cricket Creek" : lot.location}
                    </div>

                    <h2 className="font-headline text-3xl font-semibold text-neutral-800 lg:text-4xl">
                      {lot.name}
                    </h2>

                    <p className="mt-3 font-body text-xl font-medium text-primary">
                      {lot.price}{" "}
                      {lot.viewType && <span className="font-normal text-neutral-400">&mdash; {lot.viewType}</span>}
                    </p>

                    <div className="my-8 grid grid-cols-2 gap-8 border-y border-neutral-100 py-6">
                      {lot.specs.slice(0, 2).map(({ label, value, icon: Icon }) => (
                        <div key={label}>
                          <p className="mb-1 font-body text-[11px] font-semibold uppercase tracking-widest text-neutral-400">
                            {label}
                          </p>
                          <p className="flex items-center gap-2 font-body text-neutral-700">
                            <Icon className="h-4 w-4 shrink-0 text-primary" />
                            {value}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* Bespoke Call to Action */}
                    <Link className="group/btn inline-flex w-fit items-center gap-4 font-body text-base font-medium text-neutral-800 transition-colors hover:text-primary" to={`/properties/${lot.id}`}>
                      <span className="border-b-2 border-transparent pb-0.5 transition-colors group-hover/btn:border-primary">
                        Explore Property
                      </span>
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-neutral-100 transition-all group-hover/btn:bg-primary group-hover/btn:text-white">
                        <ArrowRight className="h-5 w-5" />
                      </div>
                    </Link>
                  </div>
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* Finished homes */}
      <section className="bg-[#FAF7F1] px-6 py-20 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: CINEMATIC_EASE }}
            className="mx-auto max-w-2xl text-center"
          >
            <p className="font-body text-xs font-semibold uppercase tracking-widest text-primary">
              Finished Homes
            </p>
            <h2 className="mt-3 font-headline text-3xl font-semibold text-neutral-800 sm:text-4xl">
              Built on the Lake
            </h2>
            <p className="mt-4 font-body text-base text-neutral-700/80">
              From modern builds with pools to classic stone-and-cedar retreats,
              see what a finished home on these hillsides can look like.
            </p>
          </motion.div>

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 md:h-[820px] md:grid-cols-4 md:grid-rows-2 md:gap-8"
          >
            {FINISHED_HOMES.map((home, index) => (
              <motion.div
                key={home.src}
                variants={cardItem}
                className={`group relative overflow-hidden rounded-2xl shadow-sm ring-1 ring-neutral-900/5 ${
                  index === 0
                    ? "aspect-[4/3] sm:col-span-2 md:col-span-2 md:row-span-2 md:aspect-auto"
                    : "aspect-[4/3] md:aspect-auto"
                }`}
              >
                <img
                  loading="lazy"
                  decoding="async"
                  src={home.src}
                  width={1600}
                  height={1198}
                  alt={home.alt}
                  className="h-full w-full scale-110 object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.15]"
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <Footer />
    </>
  );
}