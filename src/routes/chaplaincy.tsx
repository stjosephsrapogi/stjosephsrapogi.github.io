import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Church, ExternalLink, Music, Play, Users } from "lucide-react";

import { Button } from "@/components/ui/button";
import { PageHero, SectionHeading } from "@/components/site/PageHero";
import { VideoEmbed } from "@/components/site/VideoEmbed";
import { choirVideos } from "@/lib/chaplaincy";
import { photos } from "@/lib/photos";
import { school } from "@/lib/school";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/chaplaincy")({
  head: () => pageHead({
    path: "/chaplaincy",
    title: "Chaplaincy & YCS Choir — St. Joseph's Rapogi",
    description: "Discover the Catholic heritage and inclusive faith community of St. Joseph's National School, Rapogi, and watch the YCS Chaplaincy Choir's performances.",
    ogTitle: "Chaplaincy & Choir at St. Joseph's Rapogi",
    ogDescription: "Faith, fellowship and music: the Rapogi Chaplaincy and Young Christian Students choir.",
    ogImage: "/og/student-life.jpg",
    ogImageAlt: "Students at St. Joseph's National School, Rapogi",
  }),
  component: ChaplaincyPage,
});

function ChaplaincyPage() {
  const [selected, setSelected] = useState<(typeof choirVideos)[number]>(choirVideos[0]);

  return (
    <>
      <PageHero
        eyebrow="St. Joseph's National School, Rapogi"
        title="Chaplaincy & Choir"
        intro="Rooted in faith. United in song. A community that welcomes students of every faith."
        image={photos.procession}
      />

      <section className="mx-auto max-w-6xl px-5 py-16 md:py-20">
        <SectionHeading eyebrow="Faith & community" title="A Catholic heritage, a welcome for all" />
        <div className="mt-6 grid gap-8 md:grid-cols-2">
          <p className="text-muted-foreground md:text-lg">
            Founded in {school.founded} by {school.chaplaincy.founders}, St. Joseph's National School,
            Rapogi carries a strong Roman Catholic tradition in Migori County. Chaplaincy anchors
            that heritage in the life of the school while welcoming students from all religious backgrounds.
          </p>
          <p className="text-muted-foreground md:text-lg">
            Prayer, fellowship and music bring the community together. Through the
            {" "}{school.chaplaincy.fraternity} fraternity, the chaplaincy choir shares liturgical
            and choral performances with the school and a wider audience.
          </p>
        </div>
        <div className="mt-10 grid gap-6 border-t border-border pt-8 sm:grid-cols-3">
          {[
            { icon: Church, title: "Catholic tradition", text: "Spiritual formation grounded in the school's Roman Catholic foundation." },
            { icon: Users, title: "Faith & fellowship", text: "An inclusive school community that respects different faiths." },
            { icon: Music, title: "YCS music ministry", text: "Liturgical and choral music through Young Christian Students." },
          ].map((item) => (
            <div key={item.title}>
              <item.icon className="h-6 w-6 text-accent" />
              <h3 className="mt-4 text-xl font-semibold text-primary">{item.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-secondary/60">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow="The chaplaincy choir"
              title="Songs of faith"
              intro={`${school.chaplaincy.choirName} celebrates worship through music, including Njooni Nyote, Mtakatifu Yosefu, Amani Ya Bwana and Asante.`}
            />
            <Button asChild variant="outline">
              <a href={school.chaplaincy.channelUrl} target="_blank" rel="noopener noreferrer">
                <ExternalLink /> YouTube channel
              </a>
            </Button>
          </div>
          <div className="mt-10 grid items-start gap-8 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
            <div className="min-w-0">
              <VideoEmbed key={selected.id} id={selected.id} title={selected.title} poster={photos.procession} />
              <h3 className="mt-5 text-2xl font-semibold text-primary">{selected.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{school.chaplaincy.choirName}</p>
              <a
                className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-primary underline underline-offset-4"
                href={`https://www.youtube.com/watch?v=${selected.id}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Watch on YouTube <ExternalLink className="h-4 w-4" />
              </a>
            </div>
            <div className="divide-y divide-border border-y border-border" aria-label="Choir performances">
              {choirVideos.map((video, index) => (
                <Button
                  key={video.id}
                  variant="ghost"
                  aria-pressed={selected.id === video.id}
                  onClick={() => setSelected(video)}
                  className="h-auto w-full justify-start gap-3 whitespace-normal rounded-none px-3 py-4 text-left aria-pressed:bg-card aria-pressed:text-primary"
                >
                  <span className="w-6 shrink-0 text-xs text-muted-foreground">{String(index + 1).padStart(2, "0")}</span>
                  <span className="flex-1">{video.title}</span>
                  {selected.id === video.id && <Play className="h-4 w-4 shrink-0 text-accent" />}
                </Button>
              ))}
            </div>
          </div>
          <p className="mt-10 max-w-3xl text-sm text-muted-foreground">
            The choir's repertoire includes compositions and productions associated with
            {" "}{school.chaplaincy.musicCredits}.
          </p>
        </div>
      </section>
    </>
  );
}