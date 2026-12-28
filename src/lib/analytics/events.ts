import {
  getCurrentPageName,
  getAnalyticsUserId,
} from "./identity";
import {
  identifyCleverTapUser,
  pushCleverTapEvent,
  trackOncePerSession,
} from "./clevertap";

export function trackLandingPageViewed() {
  trackOncePerSession("landing_page_viewed", () => {
    void pushCleverTapEvent("landing_page_viewed", {
      page_name: "Homepage",
    });
  });
}

export function trackProgramExplored({
  sectionName,
  ctaName,
  programName,
}: {
  sectionName: string;
  ctaName: string;
  programName?: string;
}) {
  void pushCleverTapEvent("program_explored", {
    section_name: sectionName,
    cta_name: ctaName,
    program_name: programName ?? "All Programs",
  });
}

export function trackLearningFrameworkViewed(frameworkType = "Padho Seekho Badho") {
  trackOncePerSession("learning_framework_viewed", () => {
    void pushCleverTapEvent("learning_framework_viewed", {
      framework_type: frameworkType,
    });
  });
}

export function trackCertificationPathViewed(certificationLevelViewed: string) {
  trackOncePerSession(`certification_path_viewed_${certificationLevelViewed}`, () => {
    void pushCleverTapEvent("certification_path_viewed", {
      certification_level_viewed: certificationLevelViewed,
    });
  });
}

export function trackEnquiryStarted({
  sourcePage,
  trackInterest = "",
}: {
  sourcePage?: string;
  trackInterest?: string;
}) {
  trackOncePerSession(`enquiry_started_${sourcePage ?? getCurrentPageName()}`, () => {
    void pushCleverTapEvent("enquiry_started", {
      source_page: sourcePage ?? getCurrentPageName(),
      track_interest: trackInterest || "Not selected",
    });
  });
}

export function trackEnquirySubmitted({
  fullName,
  email,
  phone,
  city,
  learningTrack,
  enquiryType,
}: {
  fullName: string;
  email: string;
  phone: string;
  city: string;
  learningTrack: string;
  enquiryType: string;
}) {
  void identifyCleverTapUser({
    Name: fullName,
    Email: email,
    Phone: phone,
    City: city,
  });

  void pushCleverTapEvent("enquiry_submitted", {
    full_name: fullName,
    email,
    phone,
    city,
    learning_track: learningTrack,
    enquiry_type: enquiryType,
  });
}

export function getAnalyticsIdentity() {
  return {
    userId: getAnalyticsUserId(),
    pageName: getCurrentPageName(),
  };
}
