export type PortfolioVideo = {
  title: string;
  driveFileId: string | null;
};

export type LongFormCategory = {
  title: string;
  videos: PortfolioVideo[];
};

export const SHORT_FORM_VIDEOS: PortfolioVideo[] = [
  { title: "Short Form Sample 01", driveFileId: null },
  { title: "Short Form Sample 02", driveFileId: null },
  { title: "Short Form Sample 03", driveFileId: null },
  { title: "Short Form Sample 04", driveFileId: null },
  { title: "Short Form Sample 05", driveFileId: null },
  { title: "Short Form Sample 06", driveFileId: null },
  { title: "Short Form Sample 07", driveFileId: null },
  { title: "Short Form Sample 08", driveFileId: null },
];

export const LONG_FORM_CATEGORIES: LongFormCategory[] = [
  {
    title: "Faceless",
    videos: [
      { title: "Faceless Sample 01", driveFileId: null },
      { title: "Faceless Sample 02", driveFileId: null },
      { title: "Faceless Sample 03", driveFileId: null },
    ],
  },
  {
    title: "Podcast",
    videos: [
      { title: "Podcast Sample 01", driveFileId: null },
      { title: "Podcast Sample 02", driveFileId: null },
      { title: "Podcast Sample 03", driveFileId: null },
    ],
  },
  {
    title: "Talking Head",
    videos: [
      { title: "Talking Head Sample 01", driveFileId: null },
      { title: "Talking Head Sample 02", driveFileId: null },
      { title: "Talking Head Sample 03", driveFileId: null },
    ],
  },
  {
    title: "Vlog",
    videos: [
      { title: "Vlog Sample 01", driveFileId: null },
      { title: "Vlog Sample 02", driveFileId: null },
      { title: "Vlog Sample 03", driveFileId: null },
    ],
  },
];