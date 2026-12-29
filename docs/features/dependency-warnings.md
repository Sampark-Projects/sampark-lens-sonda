---
outline: deep
---

# Dependency warnings

Two copies of the same package make a bundle larger and can cause bugs. The **Issues** page of the report warns you when a
dependency is installed in more than one place. It also lists files that import each other in a circle.

<CustomImage
  src="/issues.png"
  alt="Issues page with a warning about a duplicated dependency"
  caption="Open a warning to see its details"
/>

To remove a duplicate, find the packages that ask for different versions and update them, or set one version with your
package manager's override setting.
