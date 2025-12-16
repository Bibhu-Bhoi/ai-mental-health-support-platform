FROM python:3.9-slim
WORKDIR /app
COPY ai-service/requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY ai-service/ .

# Ensure models directory exists
RUN mkdir -p models_store

EXPOSE 5000
CMD ["python", "-m", "app.main"]
