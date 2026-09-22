export const LINKS = {
  instagram: "https://www.instagram.com/allswellmag/",
  email: "mailto:vd2095@nyu.edu",
  substack: "https://substack.com/@allswellmag",
  interestForm:
    "https://docs.google.com/forms/d/e/1FAIpQLSd-moi2vRlD51W9IElUo22wNV1Ghs4N6CHNHUOPYsIIGn4SbA/viewform?usp=header",
} as const;

// Props for an <a> that opens an external site in a new tab.
export const external = { target: "_blank", rel: "noopener noreferrer" } as const;
