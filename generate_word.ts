'use strict';

var makeOrdinal = require('./makeOrdinal');
var isFinite = require('./isFinite');
var isSafeNumber = require('./isSafeNumber');

enum Digits {
    TEN = 10,
    ONE_HUNDRED = 100,
    ONE_THOUSAND = 1000,
    ONE_MILLION = 1000000,
    ONE_BILLION = 1000000000,
    ONE_TRILLION = 1000000000000,
    ONE_QUADRILLION = 1000000000000000,
}
const MAX = 9007199254740992;
const LESS_THAN_TWENTY: string[] = [
    'zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten',
    'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'
];
const TENTHS_LESS_THAN_HUNDRED: string[] = [
    'zero', 'ten', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'
];

/**
 * Converts an integer into words.
 * If number is decimal, the decimals will be removed.
 * @example toWords(12) => 'twelve'
 * @param {number|string} foreignNum
 * @param {boolean} [asOrdinal] - Deprecated, use toWordsOrdinal() instead!
 * @returns {string}
 */
function toWords(foreignNum: number | string, asOrdinal: boolean = false): string {
    let words: string;
    let num: number;
    if (typeof foreignNum === 'string') {
        num = parseInt(foreignNum, 10);
    } else {
        num = foreignNum;
    }

    if (!isFinite(num)) {
        throw new TypeError(
            'Not a finite number: ' + foreignNum + ' (' + typeof foreignNum + ')'
        );
    }
    if (!isSafeNumber(num)) {
        throw new RangeError(
            'Input is not a safe number, it’s either too large or too small.'
        );
    }
    words = generateWords(num);
    return asOrdinal ? makeOrdinal(words) : words;
}

function generateWords(num: number, addWords?: string[]): string {
    let remainder: number = undefined;
    let word: string = undefined;
    let words: string[] = addWords;

    // We’re done
    if (num === 0) {
        return !words ? 'zero' : words.join(' ').replace(/,$/, '');
    }
    // First run
    if (!words) {
        words = [];
    }
    // If negative, prepend “minus”
    if (num < 0) {
        words.push('minus');
        num = Math.abs(num);
    }

    if (num < 20) {
        remainder = 0;
        word = LESS_THAN_TWENTY[num];

    } else if (num < Digits.ONE_HUNDRED) {
        remainder = num % Digits.TEN;
        word = TENTHS_LESS_THAN_HUNDRED[Math.floor(num / Digits.TEN)];
        // In case of remainder, we need to handle it here to be able to add the “-”
        if (remainder) {
            word += '-' + LESS_THAN_TWENTY[remainder];
            remainder = 0;
        }

    } else if (num < Digits.ONE_THOUSAND) {
        remainder = num % Digits.ONE_HUNDRED;
        word = generateWords(Math.floor(num / Digits.ONE_HUNDRED)) + ' hundred';

    } else if (num < Digits.ONE_MILLION) {
        remainder = num % Digits.ONE_THOUSAND;
        word = generateWords(Math.floor(num / Digits.ONE_THOUSAND)) + ' thousand,';

    } else if (num < Digits.ONE_BILLION) {
        remainder = num % Digits.ONE_MILLION;
        word = generateWords(Math.floor(num / Digits.ONE_MILLION)) + ' million,';

    } else if (num < Digits.ONE_TRILLION) {
        remainder = num % Digits.ONE_BILLION;
        word = generateWords(Math.floor(num / Digits.ONE_BILLION)) + ' billion,';

    } else if (num < Digits.ONE_QUADRILLION) {
        remainder = num % Digits.ONE_TRILLION;
        word = generateWords(Math.floor(num / Digits.ONE_TRILLION)) + ' trillion,';

    } else if (num <= MAX) {
        remainder = num % Digits.ONE_QUADRILLION;
        word = generateWords(Math.floor(num / Digits.ONE_QUADRILLION)) +
            ' quadrillion,';
    }

    words.push(word);
    return generateWords(remainder, words);
}

module.exports = toWords;
