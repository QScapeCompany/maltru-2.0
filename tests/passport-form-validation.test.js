import test from "node:test";
import assert from "node:assert/strict";
import { isPassportFormValid } from "../src/modules/modal-passport-recipient/passport-form-validation.js";

const nextYear = new Date().getFullYear() + 1;

const validSeries = "12 34";
const validNumber = "123 456";
const validDate = "01.01.2020";

const cases = [
  {
    name: "все поля заполнены корректно",
    values: { series: validSeries, number: validNumber, date: validDate },
    expected: true,
  },
  {
    name: "пустая серия",
    values: { series: "", number: validNumber, date: validDate },
    expected: false,
  },
  {
    name: "серия без пробела",
    values: { series: "1234", number: validNumber, date: validDate },
    expected: true,
  },
  {
    name: "серия из 3 цифр",
    values: { series: "123", number: validNumber, date: validDate },
    expected: false,
  },
  {
    name: "серия из 5 цифр",
    values: { series: "12345", number: validNumber, date: validDate },
    expected: false,
  },
  {
    name: "пустой номер",
    values: { series: validSeries, number: "", date: validDate },
    expected: false,
  },
  {
    name: "номер из 5 цифр",
    values: { series: validSeries, number: "12 345", date: validDate },
    expected: false,
  },
  {
    name: "номер из 7 цифр",
    values: { series: validSeries, number: "123 4567", date: validDate },
    expected: false,
  },
  {
    name: "пустая дата",
    values: { series: validSeries, number: validNumber, date: "" },
    expected: false,
  },
  {
    name: "дата введена частично",
    values: { series: validSeries, number: validNumber, date: "01.01.20" },
    expected: false,
  },
  {
    name: "день больше 31",
    values: { series: validSeries, number: validNumber, date: "32.01.2020" },
    expected: false,
  },
  {
    name: "месяц больше 12",
    values: { series: validSeries, number: validNumber, date: "01.13.2020" },
    expected: false,
  },
  {
    name: "несуществующий день месяца",
    values: { series: validSeries, number: validNumber, date: "31.02.2020" },
    expected: false,
  },
  {
    name: "год в будущем",
    values: {
      series: validSeries,
      number: validNumber,
      date: `01.01.${nextYear}`,
    },
    expected: false,
  },
  {
    name: "заполнены только серия и номер",
    values: { series: validSeries, number: validNumber, date: "01.01.20" },
    expected: false,
  },
  {
    name: "введены серия и номер, дата пустая",
    values: { series: validSeries, number: validNumber, date: "" },
    expected: false,
  },
];

cases.forEach(({ name, values, expected }) => {
  test(name, () => {
    assert.equal(isPassportFormValid(values), expected);
  });
});
