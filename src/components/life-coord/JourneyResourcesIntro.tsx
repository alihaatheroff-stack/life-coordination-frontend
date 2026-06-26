import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { CheckCircle, Loader2 } from "lucide-react";

interface JourneyResourcesIntroProps {
  triggerLeadingIconClass: string;
  onHideInfoBox: () => void;
  onCompleteRegistration: () => void;
  isCompleting: boolean;
}

export function JourneyResourcesIntro({
  triggerLeadingIconClass,
  onHideInfoBox,
  onCompleteRegistration,
  isCompleting,
}: JourneyResourcesIntroProps) {
  return (
          <div className="flex-1 overflow-y-auto max-h-screen">
            <div className="flex-1 flex flex-col p-8 pt-16 pb-6 overflow-auto">
              <div className="max-w-4xl mx-auto w-full space-y-6">
                <Card className="shadow-lg">
                  <CardHeader className="pb-4">
                    <CardTitle className="flex items-center justify-center gap-2 text-xl">
                      <span>
                        🌱 Life Coordination (LC), currently named System: Growth,
                        Guided Toward Purpose
                      </span>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={onHideInfoBox}
                      >
                        Hide
                      </Button>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6 text-left">
                    <p className="text-sm text-muted-foreground">
                      This System is designed to help you identify, align, accompany
                      your spiritual, emotional, relational, practical life —
                      currently accounting with clarity, purpose, while evolving
                      toward discoveries of Spirit dwelling in our midst. Including
                      every: age, background, belief level, economic stance. System
                      journey meeting you where you are, designed to help you move
                      forward.
                    </p>
    
                    <Accordion
                      type="multiple"
                      className="w-full"
                      defaultValue={["orientation", "steps"]}
                    >
                      <AccordionItem
                        value="orientation"
                        className="rounded-lg border bg-primary/5 px-4 mb-2"
                      >
                        <AccordionTrigger
                          className={`hover:no-underline py-4 ${triggerLeadingIconClass}`}
                        >
                          <span className="font-semibold text-sm text-left">
                            🧭 Member Journey Orientation Start
                          </span>
                        </AccordionTrigger>
                        <AccordionContent>
                          <p className="text-xs text-muted-foreground mb-2">
                            Member Journey with either:
                          </p>
                          <ul className="text-xs space-y-1 text-muted-foreground list-disc list-inside mb-3">
                            <li>Guest Mode, X 2 trial's</li>
                            <li>Registered Mode - Personalization, Memorization</li>
                          </ul>
                          <p className="text-xs text-muted-foreground mb-2">
                            <strong>Demographic Capture:</strong> Age, marital
                            status, doctrine, maturity level's, economic class — to
                            personalizing your journey.{" "}
                            <a href="#" className="text-primary hover:underline">
                              Learn more about Demographic Capture here.
                            </a>
                          </p>
                          <p className="text-xs text-muted-foreground">
                            Toggle, wlb category prefference priorities. and through
                            Complimentary platform feature's.
                          </p>
                        </AccordionContent>
                      </AccordionItem>
    
                      <AccordionItem
                        value="steps"
                        className="rounded-lg border bg-amber-50 dark:bg-amber-950/30 px-4 mb-2"
                      >
                        <AccordionTrigger
                          className={`hover:no-underline py-4 ${triggerLeadingIconClass}`}
                        >
                          <span className="font-semibold text-sm text-left">
                            🔢 Journey Steps
                          </span>
                        </AccordionTrigger>
                        <AccordionContent>
                          <Accordion
                            type="single"
                            collapsible
                            className="w-full space-y-1"
                          >
                            <AccordionItem value="step-1" className="border-none">
                              <AccordionTrigger
                                className={`py-2 hover:no-underline text-xs font-semibold [&[data-state=open]>svg]:rotate-180 ${triggerLeadingIconClass}`}
                              >
                                1️⃣ Select Current State
                              </AccordionTrigger>
                              <AccordionContent className="text-xs pb-2">
                                <div className="space-y-2 text-muted-foreground">
                                  <p className="mb-2">
                                    Each visit; You Member will potentially help us
                                    Identify where state is; so Network throughout
                                    experience help's feel better:
                                  </p>
                                  <ul className="list-disc list-inside space-y-1 text-muted-foreground mb-2">
                                    <li>Thriving</li>
                                    <li>
                                      Persevering to thrive (Bridge-to-Thrive)
                                    </li>
                                    <li>Neutral</li>
                                    <li>Challenged</li>
                                  </ul>
                                  <p className="text-muted-foreground mb-2">
                                    Currently; your content, reflections, guides
                                    will be shaped by this selection.
                                  </p>
                                  <p className="text-muted-foreground mb-2">
                                    <strong>
                                      5TH LEVEL STEP INTEGRATION PROBABLY:
                                    </strong>{" "}
                                    IF ITS FOR SOMEBODY ELSE [(INTERCEDING)] IF
                                    THEIR DOCTRINE ALLOW'S IT. BUT TO SEE WHAT
                                    DOCTRINE'S ALLOW IT. INSTEAD OF PRAYING FOR
                                    THEMSELF'S.
                                  </p>
                                  <ul className="list-disc list-inside space-y-1 text-muted-foreground mb-2">
                                    <li>Self</li>
                                    <li>Wlb sphere</li>
                                    <li>Family</li>
                                    <li>Childhood</li>
                                    <li>
                                      Adulthood your son (do unto other's),
                                      daughter. perspective: no need to show if we
                                      have their date of birth at register or they
                                      are probably looking to minster this to them,
                                      to that perspective.
                                    </li>
                                    <li>Relative's</li>
                                    <li>Etc. …</li>
                                  </ul>
                                  <div className="mt-2 p-2 bg-background rounded">
                                    <p className="text-muted-foreground mb-1">
                                      <strong>IF REGISTERED</strong>
                                    </p>
                                    <p className="text-muted-foreground mb-1">
                                      IF BELIEVER; ARE THEY DOCTRINAL OR
                                      NON-DENOMINATIONAL
                                    </p>
                                    <p className="text-muted-foreground mb-1">
                                      COULD VIEW OTHER DOCTRINE TESTIMONIES
                                    </p>
                                    <p className="text-muted-foreground mb-1">
                                      WE KNOW THEIR MATURITY LEVEL ALREADY AT
                                      REGISTER AND DASHBOARD GUAGES
                                    </p>
                                    <p className="text-muted-foreground mb-1">
                                      <strong>GUEST MODE</strong>
                                    </p>
                                    <p className="text-muted-foreground mb-1">
                                      DOES USER PREFFER DOCTRINAL ANSWER'S OR
                                      DOESN'T MATTER.
                                    </p>
                                    <p className="text-muted-foreground mb-1">
                                      COULD VIEW ALL DOCTRINE TESTIMONIES
                                    </p>
                                    <p className="text-muted-foreground mb-1">
                                      IS USER BELIEVER OR NON BELIEVER.
                                    </p>
                                    <p className="text-muted-foreground mb-1">
                                      UNLOCK TO ALL DOCTRINE'S INCLUDING
                                      NON-DENOMINATIONAL.
                                    </p>
                                    <p className="text-muted-foreground">
                                      YOUR MATURITY LEVEL
                                    </p>
                                  </div>
                                  <p className="text-muted-foreground mt-2">
                                    <strong>Presence:</strong>
                                  </p>
                                  <ul className="list-disc list-inside space-y-1">
                                    <li>
                                      <strong>past.</strong> something of before,
                                      several day's ago. example: (trauma),
                                      childhood, for instance: faith selected: for
                                      instance; faith, other belief's, faith's,
                                      religion's, perhap's were steered born
                                      buddehist's. resource: apologetic's.
                                    </li>
                                    <li>
                                      <strong>present [DEFAULT; CHECKED].</strong>{" "}
                                      something now currently
                                    </li>
                                    <li>
                                      <strong>future.</strong> something afraid may
                                      happen in the future.
                                    </li>
                                    <li>
                                      challanged state should have other belief's,
                                      faith's, religion's, apologetic's. perhaps its
                                      situation of them of the past who's still
                                      haunting them might of been addicted to porn .
                                    </li>
                                  </ul>
                                </div>
                              </AccordionContent>
                            </AccordionItem>
    
                            <AccordionItem value="step-2" className="border-none">
                              <AccordionTrigger
                                className={`py-2 hover:no-underline text-xs font-semibold [&[data-state=open]>svg]:rotate-180 ${triggerLeadingIconClass}`}
                              >
                                2️⃣ Work-Life Balance (WLB)
                              </AccordionTrigger>
                              <AccordionContent className="text-xs pb-2">
                                <div className="space-y-2 text-muted-foreground">
                                  <p className="mb-2">
                                    This System aims to help you Focus on building
                                    harmony between Spirit, Soul, Body, (SSB) & Work
                                    Life Balance (WLB) Categories within (SSB).
                                  </p>
                                  <p className="text-muted-foreground mb-2">
                                    WLB, SSB, Topic Categories. Submersed based of
                                    state you selected.
                                  </p>
                                  <p className="text-muted-foreground mb-2">
                                    Receive holistic guidance across life areas like
                                    emotions, health, purpose, relationships —
                                    tailored to your state.
                                  </p>
                                  <ul className="list-disc list-inside space-y-1 text-muted-foreground mb-2">
                                    <li>
                                      <strong>Self:</strong> Spirit, Advocate
                                    </li>
                                    <li>
                                      <strong>Soul:</strong> Acquaintances
                                    </li>
                                    <li>Career</li>
                                    <li>Finance</li>
                                    <li>Family</li>
                                    <li>Relative's</li>
                                    <li>
                                      <strong>REVELATION:</strong> SOME PEOPLE
                                      STRUGGLE WITH BOTH SOUL AND BODY FOR INSTANCE
                                      TATOO'S= IDENTITY.
                                    </li>
                                    <li>
                                      <strong>Body:</strong> A-Z SICKKNESSES AND
                                      DISEASE'S EVEN THE MOST MARGINALIZED (AIDS,
                                      CANCER'S, IV, …)
                                    </li>
                                    <li>Environment</li>
                                    <li>
                                      <strong>SPHERE:</strong> Family (AT PHASE 9 OR
                                      7 FAMILY CHANGES EVERYONE IS YOUR FAMILY;
                                      BROTHER, SISTER. A-Z CHILDHOOD FAMILY.),
                                      Relative's, Acquaintances, Advocate
                                    </li>
                                  </ul>
                                  <p className="text-muted-foreground">
                                    <strong>5. ⭐ NEXT STEP:</strong> Your Counselor
                                    Will Now Be introduced to you. Convo exchange.
                                  </p>
                                  <p className="text-muted-foreground">
                                    INSTRUCTOR, ADVISORY TEACHER, CURRENTLY IS AIMED
                                    TO BE AT DIFFERENT PHASE'S OF USER EXPERIENCE.
                                    COUNSELOR GO'S FIRST.
                                  </p>
                                  <p className="text-muted-foreground">
                                    Counselor will begin Walking With You. After
                                    Learn step, a Counselor will Tour you through
                                    your next phases through prompts, reflections,
                                    support. You will be accompanied and certained
                                    you won't be alone.
                                  </p>
                                  <p className="text-muted-foreground">
                                    COUNSELOR COULD BE: MEET IN PERSON NUMBER IN
                                    QUE. RESERVE TIME IN COUNSELORS CALENDAR.
                                    COUNSELOR WILL BE HOSTING LIVE CONFERENCE
                                    CLASSE'S AND PERFORMING AS AH TEACHER.
                                  </p>
                                  <p>
                                    FOR NOW YOU SHOULD SEE AT RIGHT SIDE: SEE ALL
                                    COUNSELORS NOT IN FORM OF BOX BUT UNDERLINED.
                                  </p>
                                </div>
                              </AccordionContent>
                            </AccordionItem>
    
                            <AccordionItem value="step-3" className="border-none">
                              <AccordionTrigger
                                className={`py-2 hover:no-underline text-xs font-semibold [&[data-state=open]>svg]:rotate-180 ${triggerLeadingIconClass}`}
                              >
                                3️⃣ A–Z's within Each Category topic, and A-Z's of
                                that topic
                              </AccordionTrigger>
                              <AccordionContent className="text-xs pb-2">
                                <div className="space-y-2 text-muted-foreground">
                                  <p className="mb-2">
                                    Every topic includes curated support, reflection
                                    tools, group connection. Sub-topic's, covering
                                    every niche (Soul-Tie, Stronghold).
                                  </p>
                                  <p>
                                    <strong>🌟 NEXT STEP:</strong> A Counselor Will
                                    Now Begin Walking With You. After Learn step,
                                    our counselor will guide your next phases
                                    through prompts, reflections, support, You won't
                                    be alone.
                                  </p>
                                </div>
                              </AccordionContent>
                            </AccordionItem>
    
                            <AccordionItem value="step-4a" className="border-none">
                              <AccordionTrigger
                                className={`py-2 hover:no-underline text-xs font-semibold [&[data-state=open]>svg]:rotate-180 ${triggerLeadingIconClass}`}
                              >
                                4️⃣ Life School before 7.1
                              </AccordionTrigger>
                              <AccordionContent className="text-xs pb-2">
                                <div className="space-y-2 text-muted-foreground">
                                  <p>
                                    Who say's you have to stop schooling at 19
                                    year's of age or 12th grade. Grow with your
                                    class beyond those chapter's beyond age or
                                    academic school grade, re-encounter with your
                                    classmates of k-12.
                                  </p>
                                </div>
                              </AccordionContent>
                            </AccordionItem>
    
                            <AccordionItem value="step-4b" className="border-none">
                              <AccordionTrigger
                                className={`py-2 hover:no-underline text-xs font-semibold [&[data-state=open]>svg]:rotate-180 ${triggerLeadingIconClass}`}
                              >
                                4️⃣ Learn
                              </AccordionTrigger>
                              <AccordionContent className="text-xs pb-2">
                                <div className="space-y-2 text-muted-foreground">
                                  <p>
                                    Begin your path of structured, God-centered
                                    learning. Educational support for all ages —
                                    from K–12, Adult's, Elderly, charter-style to
                                    adult learning, alternative to secular
                                    platforms.
                                  </p>
                                </div>
                              </AccordionContent>
                            </AccordionItem>
    
                            <AccordionItem value="step-5" className="border-none">
                              <AccordionTrigger
                                className={`py-2 hover:no-underline text-xs font-semibold [&[data-state=open]>svg]:rotate-180 ${triggerLeadingIconClass}`}
                              >
                                5️⃣ Instructor Guidance
                              </AccordionTrigger>
                              <AccordionContent className="text-xs pb-2">
                                <div className="space-y-2 text-muted-foreground">
                                  <p>
                                    Get real-time or scheduled check-ins from
                                    equipped trained instructor's who accompanies
                                    you through your chosen categories. Helps with
                                    practical application, personalized insight,
                                    ongoing support.
                                  </p>
                                </div>
                              </AccordionContent>
                            </AccordionItem>
    
                            <AccordionItem value="step-6" className="border-none">
                              <AccordionTrigger
                                className={`py-2 hover:no-underline text-xs font-semibold [&[data-state=open]>svg]:rotate-180 ${triggerLeadingIconClass}`}
                              >
                                6️⃣ 📖 Bible Foundation
                              </AccordionTrigger>
                              <AccordionContent className="text-xs pb-2">
                                <div className="space-y-2 text-muted-foreground">
                                  <p className="mb-2">
                                    Engage with God's Word your way:
                                  </p>
                                  <p className="mb-2">
                                    COUNSELOR WILL COMPLIMENT BIBLE ACCORDING TO
                                    PROBLEM TO ALL IN CLASS.
                                  </p>
                                  <ul className="list-disc list-inside space-y-1">
                                    <li>Multiple Bible versions</li>
                                    <li>Visual & text-only formats</li>
                                    <li>
                                      Verse Referrence's: Testimonies, Sources
                                    </li>
                                    <li>Personal note-taking</li>
                                    <li>
                                      Other Tools for all maturity and learning
                                      styles
                                    </li>
                                    <li>Platform Example: LC Bible Platform</li>
                                  </ul>
                                </div>
                              </AccordionContent>
                            </AccordionItem>
    
                            <AccordionItem value="step-7" className="border-none">
                              <AccordionTrigger
                                className={`py-2 hover:no-underline text-xs font-semibold [&[data-state=open]>svg]:rotate-180 ${triggerLeadingIconClass}`}
                              >
                                7️⃣ Step Devotionals
                              </AccordionTrigger>
                              <AccordionContent className="text-xs pb-2">
                                <div className="space-y-2 text-muted-foreground">
                                  <p className="mb-2">
                                    Counselor will explain each problem walk you
                                    through step devotionals.{" "}
                                    <a
                                      href="#"
                                      className="text-primary hover:underline"
                                    >
                                      Click here for an example.
                                    </a>
                                  </p>
                                  <p className="mb-2">
                                    Daily, weekly, guided step devotionals tailored
                                    to your, selected topic, current life state's.
                                    Short, clear, designed to deepen your spiritual
                                    walk. Forgiveness & accountability exercises
                                  </p>
                                  <p className="mb-2">
                                    Based of your doctrine, other demographic's,
                                    here are, matche's of:
                                  </p>
                                  <p className="mb-2">
                                    Example State&gt; Challanged&gt;WLB
                                    Selection&gt; Career&gt; Select A-Z Index of
                                    Career&gt; H&gt; 👉{" "}
                                    <a
                                      href="#"
                                      className="text-primary hover:underline"
                                    >
                                      Click here Honesty
                                    </a>
                                    &gt;
                                  </p>
                                  <p className="mb-2">
                                    Step devotional's how do you want your
                                    response's:
                                  </p>
                                  <ul className="list-disc list-inside space-y-1 mb-2">
                                    <li>Compliment</li>
                                    <li>Celebratory.</li>
                                    <li>Contradicting</li>
                                    <li>Move me to the next step.</li>
                                  </ul>
                                  <p>
                                    Rank 1-10 either of wlb categories. Each
                                    category (relative's, acquaintances) has ah
                                    score 1-10. 1- just fresh. + More maturity.
                                  </p>
                                </div>
                              </AccordionContent>
                            </AccordionItem>
    
                            <AccordionItem value="step-8" className="border-none">
                              <AccordionTrigger
                                className={`py-2 hover:no-underline text-xs font-semibold [&[data-state=open]>svg]:rotate-180 ${triggerLeadingIconClass}`}
                              >
                                8️⃣ Series
                              </AccordionTrigger>
                              <AccordionContent className="text-xs pb-2">
                                <div className="space-y-2 text-muted-foreground">
                                  <p className="mb-2">
                                    Counselor will be going through series with you.
                                  </p>
                                  <p className="mb-2">
                                    Content; written, video, audio, serie's could be
                                    9-10 (more, less, message has to be however
                                    strong) part series that will elaborate them for
                                    you in Hour or more Compiled complementing those
                                    step devotionals. Access segmented, thematic
                                    teachings that build upon your devotionals.
                                  </p>
                                  <p>
                                    Example Series of Honesty&gt;{" "}
                                    <a
                                      href="https://youtu.be/auJZAHGrgcc?si=lrcmY1xisacaJDSx"
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="text-primary hover:underline"
                                    >
                                      https://youtu.be/auJZAHGrgcc?si=lrcmY1xisacaJDSx
                                    </a>
                                  </p>
                                </div>
                              </AccordionContent>
                            </AccordionItem>
    
                            <AccordionItem value="step-9" className="border-none">
                              <AccordionTrigger
                                className={`py-2 hover:no-underline text-xs font-semibold [&[data-state=open]>svg]:rotate-180 ${triggerLeadingIconClass}`}
                              >
                                9️⃣ Reflections
                              </AccordionTrigger>
                              <AccordionContent className="text-xs pb-2">
                                <div className="space-y-2 text-muted-foreground">
                                  <p className="mb-2">
                                    Counselor will go through REFLECTION'S SHOULD BE
                                    AFTER
                                  </p>
                                  <p className="mb-2">
                                    Personal scripture-based prompts aligned to your
                                    current life state and focus area. Use for
                                    journaling, prayer, guided discussions.
                                  </p>
                                  <p>
                                    Be prepared for encounter's what would be
                                    question's you want other's to ask you. Journal
                                    it. Exchange what you learn from each other, 5
                                    minute's before session end's, save each other's
                                    contact's if you wish too. LOGIC
                                  </p>
                                </div>
                              </AccordionContent>
                            </AccordionItem>
    
                            <AccordionItem value="step-10" className="border-none">
                              <AccordionTrigger
                                className={`py-2 hover:no-underline text-xs font-semibold [&[data-state=open]>svg]:rotate-180 ${triggerLeadingIconClass}`}
                              >
                                🔟 Practice (Do Unto Others)
                              </AccordionTrigger>
                              <AccordionContent className="text-xs pb-2">
                                <div className="space-y-2 text-muted-foreground">
                                  <p className="mb-2">
                                    Counselor wll be going through PRACTICE'S
                                  </p>
                                  <p className="mb-2">
                                    Live it out. Apply what you've learned in
                                    real-life relationships and actions.
                                  </p>
                                  <p className="mb-2">Participate in:</p>
                                  <ul className="list-disc list-inside space-y-1 mb-2">
                                    <li>
                                      In-person face-face&gt; Accountability
                                      partner&gt;
                                    </li>
                                    <li>On-Line&gt;</li>
                                    <li>
                                      A-Z Stream Room Yahoo Messenger
                                      Alternative&gt;
                                    </li>
                                    <li>Stranger Omegle clone&gt;</li>
                                    <li>
                                      Their Experience: Reflection you got from the
                                      exchange:
                                    </li>
                                    <li>Real-time service opportunities</li>
                                    <li>
                                      Live Stream, Private chats, live groups,
                                      Video, record, for note's, fellowship
                                    </li>
                                  </ul>
                                </div>
                              </AccordionContent>
                            </AccordionItem>
    
                            <AccordionItem value="step-11" className="border-none">
                              <AccordionTrigger
                                className={`py-2 hover:no-underline text-xs font-semibold [&[data-state=open]>svg]:rotate-180 ${triggerLeadingIconClass}`}
                              >
                                1️⃣1️⃣ Periodic's
                              </AccordionTrigger>
                              <AccordionContent className="text-xs pb-2">
                                <div className="space-y-2 text-muted-foreground">
                                  <p>
                                    Counselor should help you with: PERIODIC'S. Used
                                    commonly for sphere; doo you expect to meet your
                                    family or encounter reunion's when their are
                                    tragic event's, or could each other embrace each
                                    other now, reminder's to periodically encounter
                                    those connected to you, this should be customary
                                    practice Jesus Desciple's.
                                  </p>
                                </div>
                              </AccordionContent>
                            </AccordionItem>
    
                            <AccordionItem value="step-12" className="border-none">
                              <AccordionTrigger
                                className={`py-2 hover:no-underline text-xs font-semibold [&[data-state=open]>svg]:rotate-180 ${triggerLeadingIconClass}`}
                              >
                                1️⃣2️⃣ Sphere
                              </AccordionTrigger>
                              <AccordionContent className="text-xs pb-2">
                                <div className="space-y-2 text-muted-foreground">
                                  <p className="mb-2">
                                    Counselor should help you with: SPHERE
                                  </p>
                                  <p className="mb-2">
                                    Unanimous; feature's. to the church if you wish
                                    too. Community Feature reccomendation's read
                                    them though so you learn more about them
                                  </p>
                                  <p className="mb-2">
                                    Each post's has an identity of doctrine,
                                    denomination, of initial's, who posted, beside
                                    of person's profile.
                                  </p>
                                  <p className="mb-2">
                                    Potentially later we find method's to where
                                    individual could search based of specific
                                    prefference.
                                  </p>
                                  <p className="mb-2">
                                    Live; but need's this following work 👇🏼
                                  </p>
                                  <p className="mb-2">
                                    👉🏼 How actually want it to work.
                                  </p>
                                  <p className="mb-2">
                                    Anonymous Feature's: article's. (blog's),
                                    forum's, group's
                                  </p>
                                  <p>
                                    Engage with others through group chats, forums,
                                    articles, shared resources. Find community
                                    relevant to your role: parent, student, single,
                                    entrepreneur, elder, more.
                                  </p>
                                </div>
                              </AccordionContent>
                            </AccordionItem>
    
                            <AccordionItem value="step-13" className="border-none">
                              <AccordionTrigger
                                className={`py-2 hover:no-underline text-xs font-semibold [&[data-state=open]>svg]:rotate-180 ${triggerLeadingIconClass}`}
                              >
                                1️⃣3️⃣ Accountability Partnernership's
                              </AccordionTrigger>
                              <AccordionContent className="text-xs pb-2">
                                <div className="space-y-2 text-muted-foreground">
                                  <p className="mb-2">
                                    Counselor will: UNLESS MARRIED ACCOUNTABILITY
                                    PARTNER
                                  </p>
                                  <p className="mb-2">
                                    If you can't find one; we'll set you with one.
                                    From Godly accountable people; too: mentors,
                                    counselors, advisors who help you grow.
                                  </p>
                                  <p>
                                    Save playlists. Track, content's, connection's.
                                    Get encouragement, correction, rooted in truth
                                  </p>
                                </div>
                              </AccordionContent>
                            </AccordionItem>
    
                            <AccordionItem value="step-14" className="border-none">
                              <AccordionTrigger
                                className={`py-2 hover:no-underline text-xs font-semibold [&[data-state=open]>svg]:rotate-180 ${triggerLeadingIconClass}`}
                              >
                                1️⃣4️⃣ Advisory Teacher
                              </AccordionTrigger>
                              <AccordionContent className="text-xs pb-2">
                                <div className="space-y-2 text-muted-foreground">
                                  <p>
                                    Instructor, Advisory Teacher — at different
                                    phases of user experience. Counselor goes first.
                                  </p>
                                </div>
                              </AccordionContent>
                            </AccordionItem>
    
                            <AccordionItem value="step-15" className="border-none">
                              <AccordionTrigger
                                className={`py-2 hover:no-underline text-xs font-semibold [&[data-state=open]>svg]:rotate-180 ${triggerLeadingIconClass}`}
                              >
                                1️⃣5️⃣ Counselor
                              </AccordionTrigger>
                              <AccordionContent className="text-xs pb-2">
                                <div className="space-y-2 text-muted-foreground">
                                  <p>
                                    LC is working toward getting currently volunteer
                                    Counselors for each category.{" "}
                                    <a
                                      href="#"
                                      className="text-primary hover:underline"
                                    >
                                      Register Here.
                                    </a>
                                  </p>
                                </div>
                              </AccordionContent>
                            </AccordionItem>
    
                            <AccordionItem value="step-16" className="border-none">
                              <AccordionTrigger
                                className={`py-2 hover:no-underline text-xs font-semibold [&[data-state=open]>svg]:rotate-180 ${triggerLeadingIconClass}`}
                              >
                                1️⃣6️⃣ Enable / Unable / Complimentary AI
                              </AccordionTrigger>
                              <AccordionContent className="text-xs pb-2">
                                <div className="space-y-2 text-muted-foreground">
                                  <p>
                                    Counselor will guide you through: Use built-in
                                    AI tools to enhance your journey — toggle on or
                                    off based on your comfort. AI offers reminders,
                                    guidance, and personalized prompts while
                                    respecting your privacy and faith direction.
                                  </p>
                                </div>
                              </AccordionContent>
                            </AccordionItem>
    
                            <AccordionItem value="step-17" className="border-none">
                              <AccordionTrigger
                                className={`py-2 hover:no-underline text-xs font-semibold [&[data-state=open]>svg]:rotate-180 ${triggerLeadingIconClass}`}
                              >
                                1️⃣7️⃣ A-Z Live Testimonies
                              </AccordionTrigger>
                              <AccordionContent className="text-xs pb-2">
                                <div className="space-y-2 text-muted-foreground">
                                  <p>
                                    Testimonials; based of selection. Followed with
                                    testimonies to know that success that happened
                                    to 1 could potentially happen to other's, for
                                    instance family restoration.
                                  </p>
                                </div>
                              </AccordionContent>
                            </AccordionItem>
    
                            <AccordionItem value="step-18" className="border-none">
                              <AccordionTrigger
                                className={`py-2 hover:no-underline text-xs font-semibold [&[data-state=open]>svg]:rotate-180 ${triggerLeadingIconClass}`}
                              >
                                1️⃣8️⃣ SEO
                              </AccordionTrigger>
                              <AccordionContent className="text-xs pb-2">
                                <div className="space-y-2 text-muted-foreground">
                                  <p>
                                    Search engine optimization for discoverability.
                                  </p>
                                </div>
                              </AccordionContent>
                            </AccordionItem>
                          </Accordion>
                        </AccordionContent>
                      </AccordionItem>
    
                      <AccordionItem
                        value="dashboard"
                        className="rounded-lg border bg-blue-50 dark:bg-blue-950/30 px-4 mb-2"
                      >
                        <AccordionTrigger
                          className={`hover:no-underline py-4 ${triggerLeadingIconClass}`}
                        >
                          <span className="font-semibold text-sm text-left">
                            ⚙️ Dashboard Cross Refference Complimentary
                          </span>
                        </AccordionTrigger>
                        <AccordionContent>
                          <p className="text-xs text-muted-foreground mb-2">
                            Life Coordination, Learnning, Sphere, Out-door, Career
                          </p>
                          <p className="text-xs text-muted-foreground mb-2">
                            AI dashboard of his day to day his value's etcetera he
                            is ah 10 at so and so Category. Of his day day to day.
                            Same way employee could find out bout employer ; what's
                            the environment more or less is it Godly reverance. Or
                            disrespectful.
                          </p>
                          <p className="text-xs text-muted-foreground mb-2">
                            Ecommerce, Dating
                          </p>
                          <p className="text-xs text-muted-foreground">
                            Could inform the woman how courteous hgis potential boy
                            friend is from his character. For instance ai dashboard
                            could say yeah he is what he say's he is he help's his
                            mother , helps the elderly with their groceries. AI
                            hasn't heard him cus during the day actually never heard
                            him cus. Also could be transparent and say no he isn't
                            what he claim's he is at dashboard he cuse's alot to his
                            mother , grandmother, he's just terrible. Don't
                            recommend you dating him. Same man could be advised to
                            either date or not date woman same way done for man.
                            More...
                          </p>
                        </AccordionContent>
                      </AccordionItem>
    
                      <AccordionItem
                        value="content"
                        className="rounded-lg border bg-green-50 dark:bg-green-950/30 px-4 mb-2"
                      >
                        <AccordionTrigger
                          className={`hover:no-underline py-4 ${triggerLeadingIconClass}`}
                        >
                          <span className="font-semibold text-sm text-left">
                            📚 More; Content Delivery to Demographic Inclusion
                          </span>
                        </AccordionTrigger>
                        <AccordionContent>
                          <p className="text-xs text-muted-foreground mb-2">
                            <strong>Faith paths represented:</strong> (Probably;
                            Default line of most common) Non-Denominational, then
                            A-Z, Apostolic, Baptist, Catholic, more
                          </p>
                          <p className="text-xs text-muted-foreground mb-2">
                            <strong>Audience types addressed:</strong>
                          </p>
                          <ul className="text-xs list-disc list-inside space-y-1 text-muted-foreground mb-2">
                            <li>Avoiders (believe but resist relationship)</li>
                            <li>
                              Other Doctrines (legalistic or pharisaic resistance)
                            </li>
                            <li>Other Religions (committed to different faiths)</li>
                            <li>Unbelievers (who currently reject Jesus)</li>
                            <li>Seekers (curious about faith)</li>
                            <li>Believer's</li>
                          </ul>
                          <p className="text-xs text-muted-foreground mb-2">
                            <strong>Age Groups:</strong> Infants, Toddlers, Under
                            12, 13+, Young Adults, Elder's
                          </p>
                          <p className="text-xs text-muted-foreground mb-2">
                            <strong>Social Status:</strong> Single, Married,
                            Divorced, Unsure — from Luxury living to Homeless or
                            Incarcerated
                          </p>
                          <p className="text-xs text-muted-foreground">
                            🌍 All part's of Body Of Christ are included.
                          </p>
                        </AccordionContent>
                      </AccordionItem>
    
                      <AccordionItem
                        value="tools"
                        className="rounded-lg border bg-purple-50 dark:bg-purple-950/30 px-4 mb-2"
                      >
                        <AccordionTrigger
                          className={`hover:no-underline py-4 ${triggerLeadingIconClass}`}
                        >
                          <span className="font-semibold text-sm text-left">
                            💡 Tools for Support & Growth
                          </span>
                        </AccordionTrigger>
                        <AccordionContent>
                          <ul className="text-xs list-disc list-inside space-y-1 text-muted-foreground">
                            <li>Step Devotions & Series Community-embedded</li>
                            <li>Reflection's</li>
                            <li>Practice's</li>
                            <li>"Do Unto Others" Practice's</li>
                            <li>Counselor-guided sharing and feedback</li>
                            <li>
                              A Reward & Correction System for discipline and growth
                            </li>
                          </ul>
                          <p className="text-xs text-muted-foreground mt-2">
                            LC aims toward Sovereign Single Sign-On (SSO): Think of
                            how with some platform's you could signin with other
                            Network's, for Secure, simple, fast access, progress
                            saved across devices.
                          </p>
                        </AccordionContent>
                      </AccordionItem>
    
                      <AccordionItem
                        value="pledge"
                        className="rounded-lg border bg-amber-50 dark:bg-amber-950/30 px-4 mb-2"
                      >
                        <AccordionTrigger
                          className={`hover:no-underline py-4 ${triggerLeadingIconClass}`}
                        >
                          <span className="font-semibold text-sm text-left">
                            🙏 Pledge; to pledge, Join 2.4B+ Disciple Movement
                          </span>
                        </AccordionTrigger>
                        <AccordionContent>
                          <p className="text-xs text-muted-foreground mb-2">
                            <strong>Pledge Amount (Choose One):</strong>
                          </p>
                          <p className="text-xs text-muted-foreground mb-2">
                            <strong>Tithing Commitment:</strong>
                          </p>
                          <ul className="text-xs list-disc list-inside space-y-1 text-muted-foreground mb-2">
                            <li>
                              10% of my last year's earnings (Monthly / Yearly)
                            </li>
                            <li>
                              10% of my business's last year's earnings (Monthly /
                              Yearly)
                            </li>
                            <li>
                              10% of my company's last year's earnings (Monthly /
                              Yearly)
                            </li>
                          </ul>
                          <p className="text-xs text-muted-foreground mb-2">
                            <strong>Fixed Amount:</strong>
                          </p>
                          <ul className="text-xs list-disc list-inside space-y-1 text-muted-foreground mb-2">
                            <li>$1/day ($30/month)</li>
                            <li>$2,000 (Fund an MVP platform)</li>
                            <li>$25,000 (Fund a full-scale platform)</li>
                            <li>$94,000 (Fund all 47 MVP platforms)</li>
                            <li>$1,175,000 (Fund all 47 full-scale platforms)</li>
                            <li>Other: $_________</li>
                          </ul>
                          <p className="text-xs text-muted-foreground mb-2">
                            <strong>Coding/Programming:</strong>
                          </p>
                          <p className="text-xs text-muted-foreground mb-2">
                            I pledge ______ hours of my coding/programming skills.
                          </p>
                          <p className="text-xs text-muted-foreground mb-2">
                            Platform/(s): ______________________________
                          </p>
                          <p className="text-xs text-muted-foreground mb-2">
                            Back-End: _______________________________
                          </p>
                          <p className="text-xs text-muted-foreground mb-2">
                            Other; (Ex. Innovative for BOC):_________________
                          </p>
                          <p className="text-xs text-muted-foreground mb-2">
                            <strong>Other:</strong>
                          </p>
                          <p className="text-xs text-muted-foreground mb-2">
                            I pledge other assets (e.g., car, house). Details:
                            __________________
                          </p>
                          <p className="text-xs text-muted-foreground">
                            ✨ Make your pledge today. Together, let's change lives
                            — one day, one dollar, one heart at a time.
                          </p>
                        </AccordionContent>
                      </AccordionItem>
    
                      <AccordionItem
                        value="privacy"
                        className="rounded-lg border bg-slate-50 dark:bg-slate-950/30 px-4 mb-2"
                      >
                        <AccordionTrigger
                          className={`hover:no-underline py-4 ${triggerLeadingIconClass}`}
                        >
                          <span className="font-semibold text-sm text-left">
                            🔒 Access & Privacy
                          </span>
                        </AccordionTrigger>
                        <AccordionContent>
                          <p className="text-xs text-muted-foreground mb-2">
                            Life Coordination to Union is Sacred which mean's: No
                            ads, only this Platform of all in the Network (40+) we
                            aren't selling Life Coordination data.
                          </p>
                          <p className="text-xs text-muted-foreground mb-2">
                            Progress saved securely. Exploring; way's to how each
                            feature could be Accessible across all platform's.
                          </p>
                          <p className="text-xs text-muted-foreground mb-2">
                            Fully private platform. Built for trust toward spiritual
                            freedom.
                          </p>
                          <p className="text-xs text-muted-foreground">
                            <a href="#" className="text-primary hover:underline">
                              How to have Union totally sovereign where even other
                              Network's don't know click here.
                            </a>
                          </p>
                        </AccordionContent>
                      </AccordionItem>
    
                      <AccordionItem
                        value="personalize"
                        className="rounded-lg border bg-amber-50 dark:bg-amber-950/30 px-4 mb-2"
                      >
                        <AccordionTrigger
                          className={`hover:no-underline py-4 ${triggerLeadingIconClass}`}
                        >
                          <span className="font-semibold text-sm text-left">
                            📝 PERSONALIZE YOUR EXPERIENCE
                          </span>
                        </AccordionTrigger>
                        <AccordionContent>
                          <p className="text-xs text-muted-foreground mb-3">
                            Register to save your progress across all 40+ platforms
                            and get personalized recommendations.
                          </p>
                          <Button
                            onClick={onCompleteRegistration}
                            disabled={isCompleting}
                            size="sm"
                            className="w-full"
                          >
                            {isCompleting ? (
                              <>
                                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                                Completing...
                              </>
                            ) : (
                              <>
                                <CheckCircle className="h-4 w-4 mr-2" />
                                Complete Registration
                              </>
                            )}
                          </Button>
                        </AccordionContent>
                      </AccordionItem>
                    </Accordion>
    
                    <p className="text-xs text-muted-foreground italic text-center">
                      ← Complete the selections in the sidebar to unlock your
                      personalized resources
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
  );
}
