export interface Publication {
    id: string;
    title?: string;       // omit to show the card without a title
    authors?: string[];   // in order; "Hüseyin Yontar" is highlighted automatically
    publisher?: string;   // short label shown as a badge, e.g. "IEEE"
    venue?: string;       // conference or journal name
    year?: string;
    description?: string;
    paper: string;        // link to the published paper (DOI / IEEE Xplore / arXiv)
    code?: string;        // link to the source code
}

export const publications: Publication[] = [
    {
        id: "izmir-traffic-analysis",
        publisher: "IEEE",
        description: "Data-driven analysis of traffic incidents in İzmir using classification, regression, clustering to identify spatiotemporal patterns and predict incident severity.",
        paper: "https://ieeexplore.ieee.org/document/11537079",
        code: "https://github.com/HuseyinYontar/Analyzing_Traffic_Incidents_in_Izmir",
    },
];
