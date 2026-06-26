import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { PageLayout } from "@/components/layout/PageLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { ArrowLeft, MessageSquare, Star, Plus, X, GripVertical } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAboutQa } from "@/hooks/useAboutQa";

const FAQ_SCROLL_OFFSET = 240;

function scrollToQuestion(slug: string, behavior: ScrollBehavior = "smooth"): boolean {
  const el = document.getElementById(`question-${slug}`);
  if (!el) return false;

  const header = document.querySelector("header");
  const offset = header
    ? header.getBoundingClientRect().height + 20
    : FAQ_SCROLL_OFFSET;
  const top = el.getBoundingClientRect().top + window.scrollY - offset;
  window.scrollTo({ top: Math.max(0, top), behavior });
  return true;
}

const AboutQa = () => {
  const location = useLocation();
  const [openItem, setOpenItem] = useState<string | undefined>(undefined);
  const [highlightedSlug, setHighlightedSlug] = useState<string | null>(null);
  const {
    qaItems,
    loaded,
    isAdmin,
    draggedIdx,
    priorityItems,
    handleAddToPriority,
    handleRemoveFromPriority,
    handleDragStart,
    handleDragOver,
    handleDragEnd,
  } = useAboutQa();

  useEffect(() => {
    if ("scrollRestoration" in history) {
      history.scrollRestoration = "manual";
    }
  }, []);

  useEffect(() => {
    if (!location.hash || !loaded) return;

    const hashId = location.hash.slice(1);
    const slug = hashId.replace(/^question-/, "");

    window.scrollTo(0, 0);

    setOpenItem(slug);
    setHighlightedSlug(slug);

    const scroll = (behavior: ScrollBehavior) => scrollToQuestion(slug, behavior);

    const t1 = window.setTimeout(() => scroll("instant"), 80);
    const t2 = window.setTimeout(() => scroll("smooth"), 400);
    const t3 = window.setTimeout(() => scroll("smooth"), 800);

    const fadeTimer = window.setTimeout(() => setHighlightedSlug(null), 5000);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(fadeTimer);
    };
  }, [location.hash, loaded]);

  const allItemsAlpha = [...qaItems].sort((a, b) =>
    a.question.localeCompare(b.question)
  );

  const grouped: Record<string, typeof qaItems> = {};
  allItemsAlpha.forEach((item) => {
    const letter = item.question.charAt(0).toUpperCase();
    if (!grouped[letter]) grouped[letter] = [];
    grouped[letter].push(item);
  });

  const letters = Object.keys(grouped).sort();

  return (
    <PageLayout>
      <div className="container max-w-7xl mx-auto p-4 md:p-6 space-y-6">
        <Button variant="ghost" asChild>
          <Link to="/about-us">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to About Us
          </Link>
        </Button>

        <div className="text-center space-y-2">
          <h1 className="text-4xl font-bold flex items-center justify-center gap-2">
            <MessageSquare className="h-10 w-10 text-primary" />
            Q &amp; A
          </h1>
          <p className="text-lg text-muted-foreground">
            Questions &amp; Answers about Life Coordination
          </p>
        </div>

        {!loaded ? (
          <div className="py-12 text-center text-muted-foreground">Loading...</div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
            <div className="lg:col-span-3">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">A – Z Questions</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    All questions organized alphabetically
                  </p>
                </CardHeader>
                <CardContent>
                  {letters.map((letter) => (
                    <div key={letter} className="mb-4">
                      <h3 className="text-lg font-bold text-primary border-b border-primary/20 pb-1 mb-2">
                        {letter}
                      </h3>
                      <Accordion
                        type="single"
                        collapsible
                        className="w-full"
                        value={openItem}
                        onValueChange={setOpenItem}
                      >
                        {grouped[letter].map((item) => (
                          <AccordionItem
                            key={item.slug}
                            value={item.slug}
                            id={`question-${item.slug}`}
                            className={cn(
                              "rounded-lg px-1 scroll-mt-52 transition-all duration-500",
                              highlightedSlug === item.slug &&
                                "ring-2 ring-amber-400 bg-amber-50/70 dark:bg-amber-950/40 shadow-sm"
                            )}
                          >
                            <div className="flex items-center">
                              <AccordionTrigger className="flex-1 flex-row-reverse justify-end gap-3 text-left text-sm [&>svg]:rotate-0 [&[data-state=open]>svg]:rotate-180">
                                {item.question}
                              </AccordionTrigger>
                              {isAdmin && item.priority === null && (
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  className="shrink-0 ml-2 text-xs text-amber-600 hover:text-amber-700 hover:bg-amber-500/10"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    void handleAddToPriority(item);
                                  }}
                                >
                                  <Plus className="w-3 h-3 mr-1" />
                                  Add
                                </Button>
                              )}
                              {isAdmin && item.priority !== null && (
                                <span className="shrink-0 ml-2 text-xs bg-amber-500/15 text-amber-600 px-2 py-0.5 rounded font-semibold">
                                  #{item.priority}
                                </span>
                              )}
                            </div>
                            <AccordionContent className="pl-7">{item.answer}</AccordionContent>
                          </AccordionItem>
                        ))}
                      </Accordion>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            <div className="lg:col-span-2">
              <Card className="border-amber-500/30 sticky top-4">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Star className="w-5 h-5 text-amber-500 fill-amber-500" />
                    What You Should Know
                  </CardTitle>
                  <p className="text-sm text-muted-foreground">
                    {isAdmin ? "Drag to reorder · Click ✕ to remove" : "Top questions — read these first"}
                  </p>
                </CardHeader>
                <CardContent>
                  {priorityItems.length === 0 ? (
                    <p className="text-sm text-muted-foreground py-4">
                      No priority questions set yet.
                    </p>
                  ) : (
                    <div className="space-y-1">
                      {priorityItems.map((item, idx) => (
                        <div
                          key={item.id}
                          draggable={isAdmin}
                          onDragStart={() => handleDragStart(idx)}
                          onDragOver={(e) => handleDragOver(e, idx)}
                          onDragEnd={() => void handleDragEnd()}
                          className={`group flex items-start gap-2 p-3 rounded-lg border transition-colors ${
                            draggedIdx === idx
                              ? "bg-amber-500/10 border-amber-500/40"
                              : "bg-card border-border hover:bg-muted/50"
                          }`}
                        >
                          {isAdmin && (
                            <GripVertical className="w-4 h-4 mt-0.5 text-muted-foreground cursor-grab shrink-0" />
                          )}
                          <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-amber-500/15 text-amber-600 text-xs font-bold shrink-0 mt-0.5">
                            {item.priority}
                          </span>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium leading-snug">{item.question}</p>
                            <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                              {item.answer}
                            </p>
                          </div>
                          {isAdmin && (
                            <Button
                              size="icon"
                              variant="ghost"
                              className="shrink-0 w-6 h-6 opacity-0 group-hover:opacity-100 text-destructive"
                              onClick={() => void handleRemoveFromPriority(item)}
                            >
                              <X className="w-3 h-3" />
                            </Button>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </div>
    </PageLayout>
  );
};

export default AboutQa;
