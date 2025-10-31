import { colors, gradients, personalInfo } from "../index";

describe("Constants", () => {
  describe("colors", () => {
    it("should have defined colors", () => {
      expect(colors.header).toBeDefined();
      expect(colors.success).toBeDefined();
      expect(colors.error).toBeDefined();
    });
  });

  describe("gradients", () => {
    it("should have defined gradients", () => {
      expect(gradients.landing).toContain("linear-gradient");
      expect(gradients.projects).toContain("linear-gradient");
      expect(gradients.contact).toContain("linear-gradient");
    });
  });

  describe("personalInfo", () => {
    it("should have valid personal information", () => {
      expect(personalInfo.name).toBe("Max Petrov");
      expect(personalInfo.email).toContain("@");
      expect(personalInfo.github).toContain("github.com");
      expect(personalInfo.linkedin).toContain("linkedin.com");
      expect(personalInfo.skills).toBeInstanceOf(Array);
      expect(personalInfo.skills.length).toBeGreaterThan(0);
    });
  });
});

