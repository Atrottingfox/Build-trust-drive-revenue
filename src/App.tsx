import React, { Suspense, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
const Home = React.lazy(() => import('./pages/Home'));
const PersonalVideo = React.lazy(() => import('./pages/PersonalVideo'));
import { isVideoPath } from './lib/videoPath';
const HomeDraft = React.lazy(() => import('./pages/HomeDraft'));
const DFY = React.lazy(() => import('./pages/DFY'));
const Accelerator = React.lazy(() => import('./pages/Accelerator'));
const ContentArchetypeAssessment = React.lazy(() => import('./pages/ContentArchetypeAssessment'));
const EditorApplication = React.lazy(() => import('./pages/EditorApplication'));
const TheCrew = React.lazy(() => import('./pages/TheCrew'));
const AuthorityAccelerator = React.lazy(() => import('./pages/AuthorityAccelerator'));
const AuthorityBuilder = React.lazy(() => import('./pages/AuthorityBuilder'));
const BeliefMap = React.lazy(() => import('./pages/BeliefMap'));
const BeliefMapBuilder = React.lazy(() => import('./pages/BeliefMapBuilder'));
const TheBuilder = React.lazy(() => import('./pages/TheBuilder'));
const Diagnostic = React.lazy(() => import('./pages/Diagnostic'));
const BeliefShift = React.lazy(() => import('./pages/BeliefShift'));
const BeliefBuilder = React.lazy(() => import('./pages/BeliefBuilder'));
const BeliefBridge = React.lazy(() => import('./pages/BeliefBridge'));
const Resources = React.lazy(() => import('./pages/Resources'));
const ContentEngine = React.lazy(() => import('./pages/ContentEngine'));
const Builder = React.lazy(() => import('./pages/Builder'));
const LeadMagnet = React.lazy(() => import('./pages/LeadMagnet'));
const LeadLinks = React.lazy(() => import('./pages/LeadLinks'));
const DiagnosticTool = React.lazy(() => import('./pages/DiagnosticTool'));
const Quiz = React.lazy(() => import('./pages/Quiz'));
const CongruenceAudit = React.lazy(() => import('./pages/CongruenceAudit'));
const BusinessMap = React.lazy(() => import('./pages/BusinessMap'));
const Phase0 = React.lazy(() => import('./pages/Phase0'));
const InPower = React.lazy(() => import('./pages/InPower'));
const UpScale90 = React.lazy(() => import('./pages/UpScale90'));
const Journey = React.lazy(() => import('./pages/Journey'));
const OfferLadder = React.lazy(() => import('./pages/OfferLadder'));
const OperatorIntensive = React.lazy(() => import('./pages/OperatorIntensive'));
const OperatorSprint = React.lazy(() => import('./pages/OperatorSprint'));
const ApplyOperatorIntensive = React.lazy(() => import('./pages/ApplyOperatorIntensive'));
const TheEngine = React.lazy(() => import('./pages/TheEngine'));
const NinetyDayProgram = React.lazy(() => import('./pages/NinetyDayProgram'));
const ThirtyDaySprint = React.lazy(() => import('./pages/ThirtyDaySprint'));
const Apply = React.lazy(() => import('./pages/Apply'));
const Calvin = React.lazy(() => import('./pages/Calvin'));
const CalvinOriginal = React.lazy(() => import('./pages/CalvinOriginal'));
const Undeniable = React.lazy(() => import('./pages/Undeniable'));
const UndeniableNotes = React.lazy(() => import('./pages/UndeniableNotes'));
const TomPlan = React.lazy(() => import('./pages/TomPlan'));
const BrandonPlan = React.lazy(() => import('./pages/BrandonPlan'));
const DainData = React.lazy(() => import('./pages/DainData'));
const JeremyData = React.lazy(() => import('./pages/JeremyData'));
const Positioning = React.lazy(() => import('./pages/Positioning'));
const UndeniableNextSteps = React.lazy(() => import('./pages/UndeniableNextSteps'));
const UndeniableMap = React.lazy(() => import('./pages/UndeniableMap'));
const UndeniableChannels = React.lazy(() => import('./pages/UndeniableChannels'));
const UndeniableContentSystem = React.lazy(() => import('./pages/UndeniableContentSystem'));
const UndeniableHooks = React.lazy(() => import('./pages/UndeniableHooks'));
const UndeniableAdGold = React.lazy(() => import('./pages/UndeniableAdGold'));
const UndeniableShootCard = React.lazy(() => import('./pages/UndeniableShootCard'));
const TheUndeniablePlan = React.lazy(() => import('./pages/TheUndeniablePlan'));
const ThePlan = React.lazy(() => import('./pages/ThePlan'));
const TheRunSheet = React.lazy(() => import('./pages/TheRunSheet'));
const UndeniableBrand = React.lazy(() => import('./pages/UndeniableBrand'));
const UndeniableLeadMagnets = React.lazy(() => import('./pages/UndeniableLeadMagnets'));
const UndeniableContent = React.lazy(() => import('./pages/UndeniableContent'));
const UndeniableContentFoundation = React.lazy(() => import('./pages/UndeniableContentFoundation'));
const UndeniableContentShortForm = React.lazy(() => import('./pages/UndeniableContentShortForm'));
const UndeniableContentLongForm = React.lazy(() => import('./pages/UndeniableContentLongForm'));
const UndeniableContentData = React.lazy(() => import('./pages/UndeniableContentData'));
const UndeniableOps = React.lazy(() => import('./pages/UndeniableOps'));
const UndeniabilityPart2 = React.lazy(() => import('./pages/UndeniabilityPart2'));
const AdvisoryRhys = React.lazy(() => import('./pages/AdvisoryRhys'));
const FounderPartner = React.lazy(() => import('./pages/FounderPartner'));
const Partnered = React.lazy(() => import('./pages/Partnered'));
const UndeniabilityReview = React.lazy(() => import('./pages/UndeniabilityReview'));
const LinkNinja = React.lazy(() => import('./pages/LinkNinja'));
const ProfitAnalyst = React.lazy(() => import('./pages/ProfitAnalyst'));
const TheNextStage = React.lazy(() => import('./pages/TheNextStage'));
const Offer = React.lazy(() => import('./pages/Offer'));
const BrandDayOffer = React.lazy(() => import('./pages/BrandDayOffer'));
const PartnerHub = React.lazy(() => import('./pages/PartnerHub'));
const PartnerDay = React.lazy(() => import('./pages/PartnerDay'));
const StrategyDay = React.lazy(() => import('./pages/StrategyDay'));
const FoundingV5 = React.lazy(() => import('./pages/FoundingV5'));
const OpenPage = React.lazy(() => import('./pages/OpenPage'));
const AdvisoryOutline = React.lazy(() => import('./pages/AdvisoryOutline'));
const FoundingAgreement = React.lazy(() => import('./pages/FoundingAgreement'));
const SimpleDraft = React.lazy(() => import('./pages/SimpleDraft'));
const LockIn = React.lazy(() => import('./pages/LockIn'));
const LockInIntensive = React.lazy(() => import('./pages/LockInIntensive'));
const Booked = React.lazy(() => import('./pages/Booked'));
const Install = React.lazy(() => import('./pages/Install'));
const Prep = React.lazy(() => import('./pages/Prep'));
const Health = React.lazy(() => import('./pages/Health'));
const Geronimo = React.lazy(() => import('./pages/Geronimo'));
const GeronimoNextSteps = React.lazy(() => import('./pages/GeronimoNextSteps'));
const TheGeronimoPlan = React.lazy(() => import('./pages/TheGeronimoPlan'));
const TheCultivatedPlan = React.lazy(() => import('./pages/TheCultivatedPlan'));
const ClientPlan = React.lazy(() => import('./pages/ClientPlan'));
const Margot = React.lazy(() => import('./pages/Margot'));
const Dain = React.lazy(() => import('./pages/Dain'));
const Morgan = React.lazy(() => import('./pages/Morgan'));
const LearnFromThem = React.lazy(() => import('./pages/LearnFromThem'));
const Operations = React.lazy(() => import('./pages/Operations'));
const Brand = React.lazy(() => import('./pages/Brand'));
const PrivateTraining = React.lazy(() => import('./pages/PrivateTraining'));


import { Navigation } from './components/ui/Navigation';
import { LoadingMark, PartnersOpener, PrivateOpener, SiteOpener, VideoOpener, videoTone } from './components/Opener';
/* Sean, 25 Dec: the public Strategy Day pages are no longer public at $5,000, they sit behind the Scale password like /partnerday. */
import PasswordGate from './components/PasswordGate';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

/* While a page's code loads (Sean, 10 Dec): no "Loading..." words, the A
   instead. On a video page it covers the site header, in the video's colours. */
function RouteFallback() {
  const { pathname, search } = useLocation();
  if (isVideoPath(pathname)) {
    const tone = videoTone(search);
    return <LoadingMark bg={tone.bg} fg={tone.fg} cover />;
  }
  return <LoadingMark bg="#09090b" fg="#ECE8E0" cover={false} />;
}

function ToLochie() {
  const { search, hash } = useLocation();
  return <Navigate to={{ pathname: '/privatetraining-lochie', search, hash }} replace />;
}

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      {/* Sean, 10 Dec: the logo opener, first time only (shared with /v/ pages). */}
      <SiteOpener />
      {/* The video pages' opener, here rather than in the page so it is also
          the loading screen. */}
      <VideoOpener />
      <PartnersOpener />
      <PrivateOpener />
      <Navigation />
      <Suspense fallback={<RouteFallback />}>
        <Routes>
          <Route path="/" element={<HomeDraft live />} />
          {/* Personal videos, one per person. List in src/content/personal-videos.ts. Unlisted, noindex. */}
          <Route path="/v/:slug" element={<PersonalVideo />} />
          {/* Sean, 11 Dec: this one sits at the top of the site, no /v/. See src/lib/videoPath.ts. */}
          <Route path="/todelete" element={<PersonalVideo slug="todelete" />} />
          <Route path="/dfy" element={<DFY />} />
          <Route path="/accelerator" element={<Accelerator />} />
          <Route path="/content-archetype" element={<ContentArchetypeAssessment />} />
          <Route path="/editorapplication" element={<EditorApplication />} />
          <Route path="/thecrew" element={<TheCrew />} />
          <Route path="/the-crew" element={<Navigate to="/thecrew" replace />} />
          <Route path="/authorityaccelerator" element={<AuthorityAccelerator />} />
          <Route path="/authoritybuilder" element={<AuthorityBuilder />} />
          <Route path="/beliefmap" element={<BeliefMap />} />
          <Route path="/beliefmapbuilder" element={<BeliefMapBuilder />} />
          <Route path="/thebuilder" element={<TheBuilder />} />
          <Route path="/belief-shift" element={<BeliefShift />} />
          <Route path="/diagnostic" element={<Diagnostic />} />
          <Route path="/belief-builder" element={<BeliefBuilder />} />
          <Route path="/belief-bridge" element={<BeliefBridge />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/content-engine" element={<ContentEngine />} />
          <Route path="/builder" element={<Builder />} />
          {/* Lead magnet pages (Sean, 12 Dec). Config: src/content/lead-magnets.ts. */}
          <Route path="/hooks" element={<LeadMagnet slug="hooks" />} />
          <Route path="/the-events-playbook" element={<LeadMagnet slug="events-playbook" />} />
          <Route path="/content-formats" element={<LeadMagnet slug="content-formats" />} />
          <Route path="/story-sequences" element={<LeadMagnet slug="story-sequences" />} />
          <Route path="/case-study-videos" element={<LeadMagnet slug="case-studies" />} />
          <Route path="/stealing-ideas" element={<LeadMagnet slug="stealing-ideas" />} />
          {/* Moved 15 Dec 2026 (Sean): /positioning is now the gated Positioning 10 exercise. */}
          <Route path="/positioning-training" element={<LeadMagnet slug="positioning" />} />
          <Route path="/lead-links" element={<LeadLinks />} />
          <Route path="/diagnostic-tool" element={<DiagnosticTool />} />
          <Route path="/quiz" element={<Quiz />} />
          <Route path="/congruence" element={<CongruenceAudit />} />
          <Route path="/brand-day" element={<PasswordGate password="Scale" ignoreCase storageKey="strategyday-unlocked"><BrandDayOffer /></PasswordGate>} />
          <Route path="/advisory" element={<AdvisoryRhys />} />
          <Route path="/partner" element={<FounderPartner />} />
          <Route path="/partnered" element={<Partnered />} />
          <Route path="/map" element={<BusinessMap />} />
          <Route path="/phase0" element={<Phase0 />} />
          <Route path="/inpower" element={<InPower />} />
          <Route path="/upscale" element={<UpScale90 />} />
          <Route path="/journey" element={<Journey />} />
          <Route path="/ladder" element={<OfferLadder />} />
          <Route path="/operatorintensive" element={<OperatorIntensive />} />
          <Route path="/operatorsprint" element={<OperatorSprint />} />
          <Route path="/operator" element={<OperatorIntensive />} />
          <Route path="/applyforoperatorintensive" element={<ApplyOperatorIntensive />} />
          <Route path="/engine" element={<TheEngine />} />
          <Route path="/90dayprogram" element={<NinetyDayProgram />} />
          <Route path="/30-day-sprint" element={<ThirtyDaySprint />} />
          <Route path="/apply" element={<Apply />} />
          <Route path="/calvin" element={<Calvin />} />
          <Route path="/brandin48hours" element={<Calvin />} />
          <Route path="/calvincoyles" element={<CalvinOriginal />} />
          <Route path="/undeniable" element={<Undeniable />} />
          <Route path="/undeniable-notes" element={<UndeniableNotes />} />
          <Route path="/undeniablenextsteps" element={<UndeniableNextSteps />} />
          <Route path="/undeniablenextsteps/map" element={<UndeniableMap />} />
          <Route path="/undeniablenextsteps/channels" element={<UndeniableChannels />} />
          <Route path="/undeniablenextsteps/content-system" element={<UndeniableContentSystem />} />
          <Route path="/undeniablenextsteps/hooks" element={<UndeniableHooks />} />
          <Route path="/undeniablenextsteps/ad-gold" element={<UndeniableAdGold />} />
          <Route path="/undeniablenextsteps/shoot-card" element={<UndeniableShootCard />} />
          <Route path="/undeniablenextsteps/brand" element={<UndeniableBrand />} />
          <Route path="/undeniablenextsteps/lead-magnets" element={<UndeniableLeadMagnets />} />
          <Route path="/undeniablenextsteps/content" element={<UndeniableContent />} />
          <Route path="/undeniablenextsteps/content/foundation" element={<UndeniableContentFoundation />} />
          <Route path="/undeniablenextsteps/content/short-form" element={<UndeniableContentShortForm />} />
          <Route path="/undeniablenextsteps/content/long-form" element={<UndeniableContentLongForm />} />
          <Route path="/undeniablenextsteps/content/data" element={<UndeniableContentData />} />
          <Route path="/undeniablenextsteps/ops" element={<UndeniableOps />} />
          <Route path="/undeniability-part2" element={<UndeniabilityPart2 />} />
          <Route path="/undeniability-review" element={<UndeniabilityReview />} />
          <Route path="/undeniability-review/:tab" element={<UndeniabilityReview />} />
          <Route path="/undeniability-advisory" element={<Navigate to="/advisory" replace />} />
          <Route path="/theundeniableplan" element={<TheUndeniablePlan />} />
          <Route path="/theplan" element={<ThePlan />} />
          <Route path="/Theplan" element={<ThePlan />} />
          <Route path="/runsheet" element={<TheRunSheet />} />
          <Route path="/run-sheet" element={<TheRunSheet />} />
          <Route path="/linkninja" element={<LinkNinja />} />
          <Route path="/theprofitanalyst" element={<ProfitAnalyst />} />
          <Route path="/thenextstage" element={<TheNextStage />} />
          <Route path="/offer" element={<Offer />} />
          <Route path="/brandday" element={<PasswordGate password="Scale" ignoreCase storageKey="strategyday-unlocked"><BrandDayOffer /></PasswordGate>} />
          {/* The Partner Hub, one private link per partner (Sean, 25 Dec). Unlisted, noindex. */}
          {/* Renamed Associates (Sean, 25 Dec). /partners links keep working. */}
          <Route path="/associates" element={<PasswordGate password="Chosen" ignoreCase storageKey="associates-unlocked"><PartnerHub /></PasswordGate>} />
          <Route path="/associates/:slug/:key" element={<PasswordGate password="Chosen" ignoreCase storageKey="associates-unlocked"><PartnerHub /></PasswordGate>} />
          <Route path="/partners" element={<PasswordGate password="Chosen" ignoreCase storageKey="associates-unlocked"><PartnerHub /></PasswordGate>} />
          <Route path="/partners/:slug/:key" element={<PasswordGate password="Chosen" ignoreCase storageKey="associates-unlocked"><PartnerHub /></PasswordGate>} />
          <Route path="/partnerday" element={<PartnerDay />} />
          <Route path="/partnerday/pay" element={<LockIn associate />} />
          {/* Sean, 11 Dec: /founding duplicate, focused on the day. */}
          <Route path="/strategyday" element={<PasswordGate password="Scale" ignoreCase storageKey="strategyday-unlocked"><StrategyDay /></PasswordGate>} />
          {/* Sean, 16 Nov: v5 is /founding. The old tests point at it. Old pages are in git (tag pre-founding-v5-live-*). */}
          {/* Sean, 22 Nov: "swap the pages". /founding is the new design, the old /founding is at /open. Rollback: tag pre-founding-swap-20261122T2130. */}
          <Route path="/founding" element={<OpenPage live />} />
          <Route path="/founding-advisory" element={<OpenPage live advisory />} />
          <Route path="/home-draft" element={<HomeDraft />} />
          <Route path="/founding-growth" element={<OpenPage live growth />} />
          <Route path="/advisoryoutline" element={<AdvisoryOutline />} />
          <Route path="/founding-agreement" element={<FoundingAgreement />} />
          {/* Sean, 21 Nov: test with elements from ecommerceequation.com.au. Not indexed. */}
          <Route path="/founding-test" element={<FoundingV5 test />} />
          {/* Sean, 22 Nov: /open, same page and offer, access angle on the headline and promise. Not in the nav, noindex. */}
          <Route path="/open" element={<FoundingV5 />} />
          {/* Sean, 23 Nov: draft of the simplification angle, not linked, noindex. */}
          <Route path="/founding-draft" element={<SimpleDraft />} />
          <Route path="/founding-review" element={<Navigate to="/founding" replace />} />
          <Route path="/founding-v2" element={<Navigate to="/founding" replace />} />
          <Route path="/founding-v3" element={<Navigate to="/founding" replace />} />
          <Route path="/founding-v4" element={<Navigate to="/founding" replace />} />
          <Route path="/founding-v5" element={<Navigate to="/founding" replace />} />
          <Route path="/operations" element={<Operations />} />
          <Route path="/brand" element={<Brand />} />
          <Route path="/privatetraining-lochie" element={<PasswordGate password="Private" ignoreCase storageKey="private-training-unlocked"><PrivateTraining /></PasswordGate>} />
          {/* First address, 2 Jan 2027. Keeps the query and the # part. */}
          <Route path="/privatetraining" element={<ToLochie />} />
          <Route path="/lock-in" element={<LockIn />} />
          <Route path="/lock-in/:contactId" element={<LockIn />} />
          <Route path="/lock-in-intensive" element={<LockInIntensive />} />
          <Route path="/lock-in-intensive/:contactId" element={<LockInIntensive />} />
          <Route path="/booked" element={<Booked />} />
          <Route path="/install" element={<Install />} />
          {/* The prep call, with the contact id so the booking comes back attached
              to a person. Both link shapes, same as the others. */}
          <Route path="/prep" element={<Prep />} />
          <Route path="/prep/:contactId" element={<Prep />} />
          {/* The invitation email uses /install/<id>. Both shapes must work. */}
          <Route path="/install/:contactId" element={<Install />} />
          <Route path="/health" element={<Health />} />
          <Route path="/geronimo" element={<Geronimo />} />
          <Route path="/geronimonextsteps" element={<GeronimoNextSteps />} />
          <Route path="/thegeronimoplan" element={<TheGeronimoPlan />} />
          <Route path="/geronimo-theplan" element={<TheGeronimoPlan />} />
          <Route path="/geronimotheplan" element={<TheGeronimoPlan />} />
          <Route path="/thecultivatedplan" element={<TheCultivatedPlan />} />
          <Route path="/cultivated-theplan" element={<TheCultivatedPlan />} />
          <Route path="/thechloeplan" element={<TheCultivatedPlan />} />
          <Route path="/margot" element={<Margot />} />
          <Route path="/dain" element={<Dain />} />
          <Route path="/themargotplan" element={<Margot />} />
          <Route path="/learnfromthem" element={<LearnFromThem />} />
          <Route path="/learn-from-them" element={<LearnFromThem />} />
          <Route path="/stealit" element={<LearnFromThem />} />

          {/* Every client's plan page, from their own data. Declared LAST so the
              hand written pages above keep their routes. */}
          <Route path="/:slug/plan" element={<ClientPlan />} />
          <Route path="/tom" element={<TomPlan />} />
          <Route path="/brandon" element={<BrandonPlan />} />
          <Route path="/dainwalker" element={<DainData />} />
          <Route path="/jeremyhaynes" element={<JeremyData />} />
          <Route path="/positioning" element={<Positioning />} />
          <Route path="/positioning-10" element={<Positioning />} />
          <Route path="/morgan" element={<Morgan />} />
          <Route path="/morgannelson" element={<Morgan />} />
        </Routes>
      </Suspense>
    </Router>
  );
}
