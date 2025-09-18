const randomStringGenerator = (length=100) => {
  let chars = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
  let len = chars.length; // 26*2+10 => 62  => 2 => 62, 3  
  let random = "";
  for(let i = 0; i < length; i++) {
    // 0 => 0, Z => len-1
    let posn = Math.floor(Math.random() * (len-1))              // 0.061 => floor => 0, 1
    random += chars[posn]
  }

  return random
}

module.exports = {
  randomStringGenerator
}