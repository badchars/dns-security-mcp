declare module "dns-packet" {
  export interface Question {
    type: string;
    class?: string;
    name: string;
  }

  export interface Answer {
    type: string;
    class?: string;
    name: string;
    ttl?: number;
    data: any;
  }

  export interface Packet {
    id?: number;
    type?: "query" | "response";
    flags?: number;
    questions?: Question[];
    answers?: Answer[];
    authorities?: Answer[];
    additionals?: Answer[];
  }

  export interface DecodedPacket extends Packet {
    id: number;
    type: "query" | "response";
    flags: number;
    rcode?: string;
    questions: Question[];
    answers: Answer[];
    authorities: Answer[];
    additionals: Answer[];
  }

  export function encode(packet: Packet): Buffer;
  export function decode(buf: Buffer | Uint8Array): DecodedPacket;
  export function encodingLength(packet: Packet): number;

  export const RECURSION_DESIRED: number;
  export const RECURSION_AVAILABLE: number;
  export const TRUNCATED_RESPONSE: number;
  export const AUTHORITATIVE_ANSWER: number;
  export const AUTHENTIC_DATA: number;
  export const CHECKING_DISABLED: number;
  export const DNSSEC_OK: number;
}
