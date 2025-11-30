import requests
from fastapi import FastAPI, Request
from fastapi.responses import HTMLResponse, JSONResponse
from fastapi.templating import Jinja2Templates
from fastapi.staticfiles import StaticFiles
import uvicorn

from config import MAIN_URL


app = FastAPI()

app.mount("/static", StaticFiles(directory="static"), name="static")

templates = Jinja2Templates(directory="templates")

templates.env.globals["url_for"] = lambda name: f"/static/{name}"


@app.get("/", response_class=HTMLResponse)
async def read_root(request: Request):
    return templates.TemplateResponse("index.html", {"request": request})


@app.get("/getSettings", response_class=JSONResponse)
async def get_settings(idInstance: str, ApiTokenInstance: str, request: Request):
    response = requests.get(
        f"{MAIN_URL}/waInstance{idInstance}/getSettings/{ApiTokenInstance}"
    )
    if response.ok:
        return JSONResponse(content={"status": "success", "data": response.json()})
    return JSONResponse(content={"error": response.status_code, "data": response.json()}, status_code=400)


@app.get("/getStateInstance", response_class=JSONResponse)
async def get_state_instance(idInstance: str, ApiTokenInstance: str, request: Request):
    response = requests.get(
        f"{MAIN_URL}/waInstance{idInstance}/getStateInstance/{ApiTokenInstance}"
    )
    if response.ok:
        return JSONResponse(content={"status": "success", "data": response.json()})
    return JSONResponse(content={"error": response.status_code, "data": response.json()}, status_code=400)


@app.post("/sendMessage", response_class=JSONResponse)
async def send_message(idInstance: str, ApiTokenInstance: str, request: Request):
    response = requests.post(
        f"{MAIN_URL}/waInstance{idInstance}/sendMessage/{ApiTokenInstance}",
        json=await request.json()
    )
    if response.ok:
        return JSONResponse(content={"status": "success", "data": response.json()})
    return JSONResponse(content={"error": response.status_code, "data": response.json()}, status_code=400)


@app.post("/sendFileByUrl", response_class=JSONResponse)
async def send_file_by_url(idInstance: str, ApiTokenInstance: str, request: Request):
    response = requests.post(
        f"{MAIN_URL}/waInstance{idInstance}/sendFileByUrl/{ApiTokenInstance}",
        json=await request.json()
    )
    if response.ok:
        return JSONResponse(content={"status": "success", "data": response.json()})
    return JSONResponse(content={"error": response.status_code, "data": response.json()}, status_code=400)


if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000)
