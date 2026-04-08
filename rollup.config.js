export default {
  input: "src/main.js",           
  output: [
    {
      file: "dist/chai-mini-tailwind.js",        
      format: "iife",              
      name: "Chai"
    },
    {
      file: "dist/chai-mini-tailwind.min.js",     
      format: "iife",
      name: "Chai",
      plugins: []
    }
  ]
};