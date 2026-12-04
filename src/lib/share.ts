/** Share targets for "แชร์ให้เสี่ยว". Only used on pages without alcohol content. */
export function shareLinks(url: string, title: string) {
  const u = encodeURIComponent(url)
  return {
    line: `https://social-plugins.line.me/lineit/share?url=${u}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${u}`,
    x: `https://twitter.com/intent/tweet?url=${u}&text=${encodeURIComponent(title)}`,
  }
}
