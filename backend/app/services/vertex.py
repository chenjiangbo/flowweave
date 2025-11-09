import os
import json
from dotenv import load_dotenv

# 加载环境变量，以便在本地开发时使用
load_dotenv(override=True)

# 模拟的 AI 响应，用于在没有 GCP 凭证时进行测试
MOCK_AI_RESPONSE = {
    "nodes": [
        {"id": "1", "type": "input", "position": {"x": 100, "y": 100}, "data": {"label": "Start"}},
        {"id": "2", "position": {"x": 300, "y": 100}, "data": {"label": "End"}},
    ],
    "edges": [
        {"id": "e1-2", "source": "1", "target": "2"}
    ]
}

def _parse_json_from_ai_response(text: str) -> dict:
    """
    从 AI 的文本响应中稳健地提取 JSON 对象。
    处理被 markdown 代码块 (```json ... ```) 包裹的情况。
    """
    try:
        # 检查响应是否被 markdown json 代码块包裹
        if text.strip().startswith("```json"):
            # 移除前后缀
            text = text.strip()[7:-3].strip()
        
        return json.loads(text)
    except json.JSONDecodeError as e:
        print(f"错误: AI 响应不是一个有效的 JSON。响应内容: {text}")
        raise ValueError("AI response is not a valid JSON object.") from e


def generate_json(prompt: str) -> dict:
    """
    调用 Google Vertex AI (Gemini) 来根据提示词生成一个 JSON 对象。

    Args:
        prompt: 指示 AI 生成 JSON 的完整提示词。

    Returns:
        一个从 AI 响应中解析出的字典。
    """
    # 如果未设置 GCP 凭证，则使用模拟数据
    if not os.getenv("GOOGLE_APPLICATION_CREDENTIALS") or not os.getenv("GOOGLE_CLOUD_PROJECT"):
        print("警告: GCP 凭证或项目未设置, 将返回模拟的 AI 响应。")
        return MOCK_AI_RESPONSE

    import vertexai
    from vertexai.generative_models import GenerativeModel

    project = os.getenv("GOOGLE_CLOUD_PROJECT")
    location = os.getenv("GOOGLE_CLOUD_LOCATION", "us-central1")
    model_name = os.getenv("GEMINI_MODEL", "gemini-1.5-pro-preview-0409")

    try:
        vertexai.init(project=project, location=location)
        model = GenerativeModel(model_name)
        
        print("正在调用 Vertex AI...")
        response = model.generate_content(super_prompt)
        ai_response_text = response.text
        print("Vertex AI 调用成功。")

        return _parse_json_from_ai_response(ai_response_text)

    except Exception as e:
        print(f"调用 Vertex AI 时发生严重错误: {e}")
        # 在真实调用失败时，也可以选择返回一个错误指示或模拟数据
        raise

def generate_text(prompt: str) -> str:
    """
    调用 Google Vertex AI (Gemini) 来根据提示词生成纯文本。
    """
    if not os.getenv("GOOGLE_APPLICATION_CREDENTIALS") or not os.getenv("GOOGLE_CLOUD_PROJECT"):
        print("警告: GCP 凭证或项目未设置, 将返回模拟的文本响应。")
        return "自动生成的标题"

    import vertexai
    from vertexai.generative_models import GenerativeModel

    project = os.getenv("GOOGLE_CLOUD_PROJECT")
    location = os.getenv("GOOGLE_CLOUD_LOCATION", "us-central1")
    model_name = os.getenv("GEMINI_MODEL", "gemini-1.5-pro-preview-0409")

    try:
        vertexai.init(project=project, location=location)
        model = GenerativeModel(model_name)
        response = model.generate_content(prompt)
        return response.text.strip().replace('"', '')
    except Exception as e:
        print(f"调用 Vertex AI 生成文本时发生错误: {e}")
        return "生成标题失败"