# backend/pipeline.py

from langchain_openai import ChatOpenAI
from langchain_huggingface import HuggingFaceEmbeddings
from langchain_chroma import Chroma



import os
from dotenv import load_dotenv





# ✅ Initialize embeddings and DBs
embeddings = HuggingFaceEmbeddings(model_name="BAAI/bge-small-en-v1.5")

db_textbook = Chroma(
    persist_directory="./chemistry_db_mapped",
    embedding_function=embeddings
)

db_papers = Chroma(
    persist_directory="./chemistry_papers_db_mapped",
    embedding_function=embeddings
)
load_dotenv()
# ✅ Set your API key for OpenAI
api_key = os.getenv("OPENAI_API_KEY")

llm = ChatOpenAI(model_name="gpt-3.5-turbo", temperature=0.3, api_key=api_key)

# ✅ Generate questions function
def generate_questions_for_topic(topic, num_questions=10):
    textbook_results = db_textbook.similarity_search(topic, k=10)
    textbook_context = "\n\n".join([res.page_content for res in textbook_results])

    paper_results = db_papers.similarity_search(topic, k=10)
    paper_examples = "\n\n".join([res.page_content for res in paper_results])

    prompt =f"""
You are an expert JEE question setter.

Using the following context and examples, generate {num_questions} new, unique JEE-level questions with detailed solutions for **{topic}**.

**Textbook Context:**
{textbook_context}

**Previous Year Examples:**
{paper_examples}

Return your response strictly in the following JSON format:

{{
  "topic": "{topic}",
  "num_questions": {num_questions},
  "questions": [
    {{
      "id": 1,
      "label": "New JEE-Level Question 1",
      "probability": "Low",
      "question": "<Insert question text>",
      "options": ["<Option A>", "<Option B>", "<Option C>", "<Option D>"],  // optional, include only if applicable
      "solution": "<Insert full solution with explanation>",
      "tags": ["Electrochemistry", "Galvanic Cell"],  // optional, include if relevant
      "difficulty": "Moderate"  // optional, "Easy", "Moderate", "Hard"
    }}
  ]
}}

Only return valid JSON. Do not include any markdown, headers, or formatting outside of the JSON object.
"""

    response = llm.predict(prompt)
    return response

# ✅ Probability tagging function
def auto_tag_each_generated_question(generated_questions_text, db_papers, embeddings):
    questions = generated_questions_text.split("\n\n")
    tagged_questions = []

    for q in questions:
        if q.strip() == "":
            continue

        results = db_papers.similarity_search(q, k=1)
        tag = "High" if results else "Low"

        if "*Solution:*" in q:
            parts = q.split("*Solution:*")
            question_part = parts[0].strip()
            solution_part = "*Solution:*" + parts[1].strip()
            tagged_q = f"{question_part}\n[Probability: {tag}]\n{solution_part}"
        else:
            tagged_q = f"{q}\n[Probability: {tag}]"

        tagged_questions.append(tagged_q)

    return "\n\n".join(tagged_questions)
