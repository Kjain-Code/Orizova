// Web-optimised copies (720p H.264, ~3–8 MB each) generated from the
// originals in src/assets/videos/. The originals were 1080p (several in HEVC,
// which many browsers can't play) and ~370 MB in total.
import pehnawaReelEdit from '../../assets/videos-web/pehnawa-brand-film.mp4';
import drPathLab from '../../assets/videos-web/diagnostic-lab.mp4';
import raviTraderReel3 from '../../assets/videos-web/ravi-traders.mp4';
import carEditing from '../../assets/videos-web/car-reel.mp4';
import reel1 from '../../assets/videos-web/doctor-informative.mp4';
import reel2 from '../../assets/videos-web/showroom.mp4';
import video0727 from '../../assets/videos-web/paint-dealers.mp4';
import typography from '../../assets/videos-web/typography-1.mp4';
import typography2 from '../../assets/videos-web/typography-2.mp4';
import magzine from '../../assets/videos-web/magazine-ad.mp4';
import hamper from '../../assets/videos-web/hamper-ad.mp4';
import pPehnawa from '../../assets/videos-web/posters/pehnawa-brand-film.webp';
import pDrPath from '../../assets/videos-web/posters/diagnostic-lab.webp';
import pRavi from '../../assets/videos-web/posters/ravi-traders.webp';
import pCar from '../../assets/videos-web/posters/car-reel.webp';
import pReel1 from '../../assets/videos-web/posters/doctor-informative.webp';
import pReel2 from '../../assets/videos-web/posters/showroom.webp';
import p0727 from '../../assets/videos-web/posters/paint-dealers.webp';
import pTypo from '../../assets/videos-web/posters/typography-1.webp';
import pTypo2 from '../../assets/videos-web/posters/typography-2.webp';
import pMag from '../../assets/videos-web/posters/magazine-ad.webp';
import pHamper from '../../assets/videos-web/posters/hamper-ad.webp';
// AI videos (added 21 Nov 2026) — AI presenter, UGC-style real-estate ads.
import aiPlots from '../../assets/videos-web/ai-plots-ugc-shadnagar.mp4';
import aiVilla from '../../assets/videos-web/ai-villa-ugc-hyderabad.mp4';
import pAiPlots from '../../assets/videos-web/posters/ai-plots-ugc-shadnagar.webp';
import pAiVilla from '../../assets/videos-web/posters/ai-villa-ugc-hyderabad.webp';
// Added 2 Dec 2026 — AI presenter (own brand), AI villa walkthrough, 2 wedding planner ads.
import aiOrizova from '../../assets/videos-web/ai-orizova-presenter.mp4';
import aiVillaWalk from '../../assets/videos-web/ai-villa-walkthrough-taramatipet.mp4';
import weddingFilm from '../../assets/videos-web/wedding-planner-brand-film.mp4';
import weddingDecor from '../../assets/videos-web/royal-wedding-decor-reel.mp4';
import pAiOrizova from '../../assets/videos-web/posters/ai-orizova-presenter.webp';
import pAiVillaWalk from '../../assets/videos-web/posters/ai-villa-walkthrough-taramatipet.webp';
import pWeddingFilm from '../../assets/videos-web/posters/wedding-planner-brand-film.webp';
import pWeddingDecor from '../../assets/videos-web/posters/royal-wedding-decor-reel.webp';
// Added 8 Dec 2026 — 2 AI presenter ads for our own brand (social media + Meta ads) and an AI Christmas story film.
import aiSocialPresenter from '../../assets/videos-web/ai-social-media-presenter.mp4';
import aiMetaPresenter from '../../assets/videos-web/ai-meta-ads-presenter.mp4';
import aiChristmas from '../../assets/videos-web/ai-christmas-story-film.mp4';
import pAiSocialPresenter from '../../assets/videos-web/posters/ai-social-media-presenter.webp';
import pAiMetaPresenter from '../../assets/videos-web/posters/ai-meta-ads-presenter.webp';
import pAiChristmas from '../../assets/videos-web/posters/ai-christmas-story-film.webp';

// Small (240×427) posters for phones — used via srcSet in the gallery cards.
import pPehnawaSm from '../../assets/videos-web/posters/sm/pehnawa-brand-film.webp';
import pDrPathSm from '../../assets/videos-web/posters/sm/diagnostic-lab.webp';
import pRaviSm from '../../assets/videos-web/posters/sm/ravi-traders.webp';
import pCarSm from '../../assets/videos-web/posters/sm/car-reel.webp';
import pReel1Sm from '../../assets/videos-web/posters/sm/doctor-informative.webp';
import pReel2Sm from '../../assets/videos-web/posters/sm/showroom.webp';
import p0727Sm from '../../assets/videos-web/posters/sm/paint-dealers.webp';
import pTypoSm from '../../assets/videos-web/posters/sm/typography-1.webp';
import pTypo2Sm from '../../assets/videos-web/posters/sm/typography-2.webp';
import pMagSm from '../../assets/videos-web/posters/sm/magazine-ad.webp';
import pHamperSm from '../../assets/videos-web/posters/sm/hamper-ad.webp';
import pAiPlotsSm from '../../assets/videos-web/posters/sm/ai-plots-ugc-shadnagar.webp';
import pAiVillaSm from '../../assets/videos-web/posters/sm/ai-villa-ugc-hyderabad.webp';
import pAiOrizovaSm from '../../assets/videos-web/posters/sm/ai-orizova-presenter.webp';
import pAiVillaWalkSm from '../../assets/videos-web/posters/sm/ai-villa-walkthrough-taramatipet.webp';
import pWeddingFilmSm from '../../assets/videos-web/posters/sm/wedding-planner-brand-film.webp';
import pWeddingDecorSm from '../../assets/videos-web/posters/sm/royal-wedding-decor-reel.webp';
import pAiSocialPresenterSm from '../../assets/videos-web/posters/sm/ai-social-media-presenter.webp';
import pAiMetaPresenterSm from '../../assets/videos-web/posters/sm/ai-meta-ads-presenter.webp';
import pAiChristmasSm from '../../assets/videos-web/posters/sm/ai-christmas-story-film.webp';

// Only real, local videos from src/assets/videos/ — nothing here links out to Instagram.

// Categories drive the filter buttons on /creative-work (only categories that
// have at least one video are shown). `client` is the brand / type of business.
//
// AI videos: use category "AI Videos" and add `kind` — 'ugc', 'product',
// 'avatar', 'reel' or 'explainer'. They then also appear on the AI video
// service pages (/services/ai-video-production and the UGC / product / avatar
// pages show their own kind first) and the city AI video pages. Example:
//   import aiSkincare from '../../assets/videos-web/ai-skincare-ugc.mp4';
//   import pAiSkincare from '../../assets/videos-web/posters/ai-skincare-ugc.webp';
//   { id: 12, title: 'Skincare UGC Ad', client: 'D2C skincare brand', category: 'AI Videos', kind: 'ugc', video: aiSkincare, poster: pAiSkincare },
// Keep files web-sized: 720p H.264 MP4 (~3–8 MB) + a 360×640 WebP poster,
// plus a 240×427 copy in posters/sm/ (add it as `posterSm`) for phones.
//
// POSTERS / static ad creatives (images): put the file in src/assets/creatives/
// (WebP or JPG, max ~1080px wide, under ~300 KB), import it, and add an entry
// with `image` instead of `video` + `poster`, category "Ad Posters". A
// "Ad Posters" filter button appears on /creative-work by itself. Example:
//   import cPlotOffer from '../../assets/creatives/plot-offer-hyderabad.webp';
//   { id: 14, title: 'Plot Offer Poster', client: 'Villa plots, Hyderabad', category: 'Ad Posters', image: cPlotOffer },
// Any shape works (1:1, 4:5, 9:16) — it is shown whole, never cropped.
const creativeWork = [
  { id: 12, title: "AI Presenter Plot Ad", client: "Villa plots, Shadnagar", category: "AI Videos", kind: "ugc", video: aiPlots, poster: pAiPlots, posterSm: pAiPlotsSm },
  { id: 13, title: "AI Luxury Villa Ad", client: "Villa project, Hyderabad", category: "AI Videos", kind: "ugc", video: aiVilla, poster: pAiVilla, posterSm: pAiVillaSm },
  { id: 14, title: "AI Presenter Agency Ad", client: "Orizova Digital (our own brand)", category: "AI Videos", kind: "avatar", video: aiOrizova, poster: pAiOrizova, posterSm: pAiOrizovaSm },
  { id: 18, title: "AI Presenter Social Media Ad", client: "Orizova Digital (our own brand)", category: "AI Videos", kind: "avatar", video: aiSocialPresenter, poster: pAiSocialPresenter, posterSm: pAiSocialPresenterSm },
  { id: 19, title: "AI Presenter Meta Ads Explainer", client: "Orizova Digital (our own brand)", category: "AI Videos", kind: "avatar", video: aiMetaPresenter, poster: pAiMetaPresenter, posterSm: pAiMetaPresenterSm },
  { id: 20, title: "AI Christmas Story Film", client: "Festive storytelling reel", category: "AI Videos", kind: "reel", video: aiChristmas, poster: pAiChristmas, posterSm: pAiChristmasSm },
  { id: 15, title: "AI Villa Walkthrough Ad", client: "Villa project, Taramatipet (Hyderabad)", category: "AI Videos", kind: "ugc", video: aiVillaWalk, poster: pAiVillaWalk, posterSm: pAiVillaWalkSm },
  { id: 11, title: "AI Gift Hamper Ad", client: "Festive gift hampers", category: "AI Videos", kind: "product", video: hamper, poster: pHamper, posterSm: pHamperSm },
  { id: 1, title: "Shopping Mall Brand Film", client: "Pehnawa Shopping Mall", category: "Brand Films & Ads", video: pehnawaReelEdit, poster: pPehnawa, posterSm: pPehnawaSm },
  { id: 16, title: "Wedding Planner Brand Film", client: "Wedding planner", category: "Brand Films & Ads", video: weddingFilm, poster: pWeddingFilm, posterSm: pWeddingFilmSm },
  { id: 17, title: "Royal Wedding Décor Reel", client: "Wedding planner", category: "Brand Films & Ads", video: weddingDecor, poster: pWeddingDecor, posterSm: pWeddingDecorSm },
  { id: 2, title: "Diagnostic Lab Promo", client: "Diagnostic lab", category: "Brand Films & Ads", video: drPathLab, poster: pDrPath, posterSm: pDrPathSm },
  { id: 10, title: "Magazine-Style Ad", client: "Ad creative", category: "Brand Films & Ads", video: magzine, poster: pMag, posterSm: pMagSm },
  { id: 3, title: "Paint Dealer Reel", client: "Ravi Traders", category: "Reels & Social", video: raviTraderReel3, poster: pRavi, posterSm: pRaviSm },
  { id: 7, title: "Paint Finish Product Reel", client: "Paint dealer", category: "Reels & Social", video: video0727, poster: p0727, posterSm: p0727Sm },
  { id: 4, title: "Cinematic Car Reel", client: "Automobile", category: "Reels & Social", video: carEditing, poster: pCar, posterSm: pCarSm },
  { id: 9, title: "Showroom Walkthrough Reel", client: "Retail showroom", category: "Reels & Social", video: reel2, poster: pReel2, posterSm: pReel2Sm },
  { id: 5, title: "Doctor Explainer Video", client: "Healthcare", category: "Informative & Typography", video: reel1, poster: pReel1, posterSm: pReel1Sm },
  { id: 8, title: "Kinetic Typography Reel", client: "Educational content", category: "Informative & Typography", video: typography, poster: pTypo, posterSm: pTypoSm },
  { id: 6, title: "Animated Typography Reel", client: "Educational content", category: "Informative & Typography", video: typography2, poster: pTypo2, posterSm: pTypo2Sm },
];

export default creativeWork;
