// constants/developerData.ts

import { CodeTab } from "@/app/types/developer";

export const CODE_TABS: CodeTab[] = [
  {
    id: "js",
    label: "example.js",
    language: "javascript",
    content: [
      { lineNumber: 1, content: "", type: "normal" },
      {
        lineNumber: 2,
        content: "const sha256 = require( 'js-sha256' );",
        type: "keyword",
      },
      { lineNumber: 3, content: "", type: "normal" },
      {
        lineNumber: 4,
        content: "function getGravatarURL( email ) {",
        type: "function",
      },
      {
        lineNumber: 5,
        content: "  // Trim leading and trailing whitespace from",
        type: "comment",
      },
      {
        lineNumber: 6,
        content: "  // an email address and force all characters",
        type: "comment",
      },
      { lineNumber: 7, content: "  // to lower case.", type: "comment" },
      {
        lineNumber: 8,
        content: "  const address = String( email ).trim().toLowerCase();",
        type: "keyword",
      },
      { lineNumber: 9, content: "", type: "normal" },
      {
        lineNumber: 10,
        content: "  // Create a SHA256 hash of the final string",
        type: "comment",
      },
      {
        lineNumber: 11,
        content: "  const hash = sha256( address );",
        type: "keyword",
      },
      { lineNumber: 12, content: "", type: "normal" },
      {
        lineNumber: 13,
        content: "  // Grab the actual image URL",
        type: "comment",
      },
      {
        lineNumber: 14,
        content: "  return `https://gravatar.com/avatar/${ hash }`;",
        type: "keyword",
      },
      { lineNumber: 15, content: "}", type: "normal" },
    ],
  },
  {
    id: "php",
    label: "example.php",
    language: "php",
    content: [
      { lineNumber: 1, content: "<?php", type: "keyword" },
      { lineNumber: 2, content: "", type: "normal" },
      {
        lineNumber: 3,
        content: "function get_gravatar_url( $email ) {",
        type: "function",
      },
      {
        lineNumber: 4,
        content: "  // Trim leading and trailing whitespace from",
        type: "comment",
      },
      {
        lineNumber: 5,
        content: "  // an email address and force all characters",
        type: "comment",
      },
      { lineNumber: 6, content: "  // to lower case.", type: "comment" },
      {
        lineNumber: 7,
        content: "  $address = strtolower( trim( $email ) );",
        type: "variable",
      },
      { lineNumber: 8, content: "", type: "normal" },
      {
        lineNumber: 9,
        content: "  // Create a SHA256 hash of the final string",
        type: "comment",
      },
      {
        lineNumber: 10,
        content: '  $hash = hash( "sha256", $address );',
        type: "variable",
      },
      { lineNumber: 11, content: "", type: "normal" },
      {
        lineNumber: 12,
        content: "  // Grab the actual image URL",
        type: "comment",
      },
      {
        lineNumber: 13,
        content: '  return "https://gravatar.com/avatar/{$hash}";',
        type: "keyword",
      },
      { lineNumber: 14, content: "}", type: "normal" },
    ],
  },
];
