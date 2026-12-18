// YouTube uses the root dark attribute for some colors outside its theme tokens.
const root = document.documentElement;
const applyDarkAppearance = () => {
  if (!root.hasAttribute("dark")) root.setAttribute("dark", "");
};

applyDarkAppearance();
new MutationObserver(applyDarkAppearance).observe(root, {
  attributes: true,
  attributeFilter: ["dark"],
});
