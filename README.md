# Guess the Next Word

Play it: https://jiaming-sun-900.github.io/next-word/

A small word-guessing game built on the Provo Corpus. You get one passage, revealed one word at a time, and you guess each next word. After each guess you see what the students in the original study guessed, and if you want, what GPT-2 small predicted.

Nothing you type is stored or sent anywhere. The heart in the corner keeps only an anonymous total, counted by a small Cloudflare Worker with a D1 table (`likes-worker/`); it stores no IPs, cookies or identities. The page itself is a single `index.html` plus `provo.json`.

## Data

Passages and student guesses come from the Provo Corpus: Luke, S. G., & Christianson, K. (2018). The Provo Corpus: A large eye-tracking corpus with predictability norms. *Behavior Research Methods*, 50, 826–833. Data on [OSF](https://osf.io/sjefs/), CC-BY 4.0. Responses are shown lowercased after the authors' spelling correction.

GPT-2 probabilities are GPT-2 small's next-word probabilities, computed for a BME 4191 class project by Jiaming Sun.
