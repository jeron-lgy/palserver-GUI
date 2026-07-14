export default function isASCII(str: string) {
  return /^[\x00-\x7F]*$/.test(str);
}
