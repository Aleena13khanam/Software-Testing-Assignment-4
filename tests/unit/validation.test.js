import { expect } from "chai";
import {
  validateEmail,
  validatePassword,
  validateUsername,
} from "../../src/utils/validators.js";

describe("Validation Unit Tests", function () {
  describe("Email Validation", function () {
    it("should pass for a valid email format", function () {
      expect(validateEmail("student@example.com")).to.equal(true);
    });

    it("should fail when @ symbol is missing", function () {
      expect(validateEmail("studentexample.com")).to.equal(false);
    });

    it("should fail when domain is missing", function () {
      expect(validateEmail("student@")).to.equal(false);
    });

    it("should fail when email is empty", function () {
      expect(validateEmail("")).to.equal(false);
    });
  });

  describe("Password Validation", function () {
    it("should pass for valid password with 6 chars", function () {
      expect(validatePassword("123456")).to.equal(true);
    });

    it("should fail for short password less than 6", function () {
      expect(validatePassword("123")).to.equal(false);
    });
  });

  describe("Username Validation", function () {
    it("should pass for valid username 3 chars or more", function () {
      expect(validateUsername("abc")).to.equal(true);
    });

    it("should fail for short username less than 3", function () {
      expect(validateUsername("ab")).to.equal(false);
    });
  });
});
