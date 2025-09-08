import { murmur3_32 } from "./utils.js";

class HashMap {
  len = 6;
  buckets = Array(this.len).fill([]);

  bucket(key) {
    const hashCode = murmur3_32(key);
    const index = hashCode % this.len;
    return this.buckets[index];
  }

  entry(key) {
    const bucket = this.bucket(key);
    return bucket.find((entry) => entry.key === key);
  }

  set(key, value) {
    const bucket = this.bucket(key);
    const entry = this.entry(key);
    if (entry) {
      entry.value = value;
    } else {
      bucket.push({ key, value });
    }
  }

  get(key) {
    const entry = this.entry(key);
    return entry?.value || undefined;
  }
}

const dinner = new HashMap();
dinner.set("meal", "rice");
console.log("get -> ", dinner.get("meal"));
