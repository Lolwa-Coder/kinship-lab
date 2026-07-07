# Kinship Lab

**One family, seven ways to name it** — an interactive tour of the seven classic kinship terminology systems used in cultural anthropology.

Move between systems and watch every relative's *term* recompute live. The same cousin can become a brother, a stranger, or the person you're expected to marry, depending on how a culture carves up its kin.

## The seven systems

| System | Type | Idea in one line |
|---|---|---|
| **Eskimo** | Lineal | Only the nuclear family gets unique names (the Western system). |
| **Hawaiian** | Generational | Only generation and sex matter — every cousin is a sibling. |
| **Sudanese** | Descriptive | Every relative gets a different name (like Latin). |
| **Iroquois** | Bifurcate merging | Parallel cousins are siblings; cross cousins are separate. |
| **Dravidian** | Cross-affinity | Cross cousins are in-laws — the logic of cross-cousin marriage. |
| **Crow** | Matrilineal skewing | Lineage beats generation — your father's sister's son is a "father." |
| **Omaha** | Patrilineal skewing | The mirror image of Crow. |

## How to use

- **Hover** any person to hear who they are and why they get that name.
- **Hover** a name in the legend to highlight everyone who shares it.
- **Tap** a person to follow their term across all seven systems.

## Running locally

It's a static site — no build step. Open `index.html`, or serve the folder:

```bash
python -m http.server 4173
```

Then visit <http://localhost:4173>.

## Credits

Built around the terminology systems classically described by **Lewis Henry Morgan** and codified by **George Peter Murdock**. Dravidian terms are given in Tamil.
