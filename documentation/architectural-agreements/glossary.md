# Elaboration (web front-end and node). Architectural agreements. Glossary

## Cohesion

Cohesion refers to the degree to which the elements inside a module belong together.
In one sense,
it is a measure of the strength of relationship between the methods and data of a class
and some unifying purpose or concept served by that class.
In another sense, it is a measure of the strength of relationship between the class's methods and data.

Cohesion is an ordinal type of measurement and is usually described as “high cohesion” or “low cohesion”.
Modules with high cohesion tend to be preferable,
because high cohesion is associated with several desirable software traits including robustness, reliability,
reusability, and understandability.
In contrast,
low cohesion is associated with undesirable traits such as being difficult to maintain, test, reuse, or understand.

Cohesion is often contrasted with [coupling](#Coupling).
High cohesion often correlates with loose coupling, and vice versa.

## Coupling

Coupling is the degree of interdependence between software modules,
a measure of how closely connected two routines or modules are, and the strength of the relationships between modules.
Coupling is not binary but multidimensional.

Coupling is usually contrasted with [cohesion](#Cohesion).
Low coupling often correlates with high cohesion, and vice versa.
Low coupling is often thought to be a sign of a well-structured computer system and a good design,
and when combined with high cohesion, supports the general goals of high readability and maintainability.
