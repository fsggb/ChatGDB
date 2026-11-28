# Mémoire du laboratoire ChatGDB (supprimé le 28/11/2026)

Le laboratoire (page d'essais pour l'administrateur) a été retiré. Ce document garde ce qu'il avait établi.

## Budget
Workers AI : **10 000 Neurons par jour** pour tout le compte (remise à zéro à 00 h UTC), gratuits. 1 Neuron ≈ 0,000011 $.

## Modèles de texte essayés (prix en Neurons par million de jetons : entrée / sortie)
| Modèle | Identifiant | Entrée | Sortie |
|---|---|---|---|
| Llama 3.1 8B (rapide) | `@cf/meta/llama-3.1-8b-instruct-fp8-fast` | 4119 | 34868 |
| Llama 3.3 70B (rapide) | `@cf/meta/llama-3.3-70b-instruct-fp8-fast` | 26668 | 204805 |
| Llama 4 Scout 17B | `@cf/meta/llama-4-scout-17b-16e-instruct` | 24545 | 77273 |
| Qwen3 30B-A3B | `@cf/qwen/qwen3-30b-a3b-fp8` | 4625 | 30475 |
| GPT-OSS 120B | `@cf/openai/gpt-oss-120b` | 31818 | 68182 |
| GPT-OSS 20B | `@cf/openai/gpt-oss-20b` | 18182 | 27273 |
| Mistral Small 3.1 24B | `@cf/mistralai/mistral-small-3.1-24b-instruct` | 31876 | 50488 |
| Gemma 4 26B-A4B | `@cf/google/gemma-4-26b-a4b-it` | 9091 | 27273 |
| GLM-4.7-Flash | `@cf/zai-org/glm-4.7-flash` | 5500 | 36400 |
| Nemotron 3 120B | `@cf/nvidia/nemotron-3-120b-a12b` | 45455 | 136364 |
| Qwen3.8 27B | `@cf/qwen/qwen3.8-27b` | 40909 | 290909 |
| Granite 4.0 micro | `@cf/ibm-granite/granite-4.0-h-micro` | 1542 | 10158 |

Pistes pour **aider Claude quand les crédits sont épuisés** : Llama 3.1 8B, Qwen3 30B-A3B, GLM-4.7-Flash et Granite micro sont les moins chers ;
GPT-OSS 120B et Llama 3.3 70B sont les plus capables dans la gamme moyenne ; Qwen3.8 27B et Nemotron 120B coûtent le plus cher. À réévaluer sur des questions
réelles de la fédération avant d'en brancher un.

## Autres fonctions du laboratoire
- Dictée (Whisper), voix (MeloTTS), recherche par le sens (bge-m3).
- Génération d'images (Claude n'en génère pas), modèles disponibles :
- FLUX.1 schnell (rapide, très bon) (`@cf/black-forest-labs/flux-1-schnell`)
- FLUX.2 klein 4B (rapide, détaillé) (`@cf/black-forest-labs/flux-2-klein-4b`)
- FLUX.2 klein 9B (qualité) (`@cf/black-forest-labs/flux-2-klein-9b`)
- FLUX.2 dev (meilleure qualité, plus lent) (`@cf/black-forest-labs/flux-2-dev`)
- Leonardo Phoenix 1.0 (texte dans l'image) (`@cf/leonardo/phoenix-1.0`)
- Leonardo Lucid Origin (réalisme) (`@cf/leonardo/lucid-origin`)
- SDXL Lightning (bêta, très rapide) (`@cf/bytedance/stable-diffusion-xl-lightning`)
- Stable Diffusion XL base (bêta) (`@cf/stabilityai/stable-diffusion-xl-base-1.0`)
- DreamShaper 8 LCM (rapide, simple) (`@cf/lykon/dreamshaper-8-lcm`)
