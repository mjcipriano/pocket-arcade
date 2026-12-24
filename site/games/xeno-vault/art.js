// Reel symbols in the order of `names` in engine.mjs. Made from art/xeno-vault.json.
const files=['oracle','warden','salvager','moon','crystal','beacon','wild','portal'];
export const art=files.map(name=>new URL('symbols/'+name+'.webp',import.meta.url).href);
// Hold every symbol in memory so the reels never wait on the network mid-spin.
export const preloaded=art.map(src=>{const img=new Image();img.src=src;return img;});
