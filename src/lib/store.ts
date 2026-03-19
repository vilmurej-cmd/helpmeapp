"use client";
export function getHelpContact():string{if(typeof window==="undefined")return"";return localStorage.getItem("hm_contact")||""}
