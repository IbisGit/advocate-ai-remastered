# Local AI setup

Open AI Assistant, select a model, then choose “Download and load model”. The default Fast option uses `Qwen2.5-0.5B-Instruct-q4f32_1-MLC`, with approximately 309 MB of weights. The Standard option retains the previous `Llama-3.2-1B-Instruct-q4f32_1-MLC` model, with approximately 773 MB of weights. Runtime files and other assets add to the download. The smaller model may be less capable, particularly for complex legal work. Download time depends on the connection and model host. Browser caching can avoid downloading model files again, but clearing browser storage can remove them.

WebLLM runs the model in a Web Worker. A compatible WebGPU browser, sufficient memory and storage, and network access to the model hosts are required for initial download. No model is downloaded automatically and prompts are not sent to a cloud AI service. Streaming and interruption are supported while the assistant is open. Model and worker resources are released on leaving the page; browser caches may persist.

Neither model is an Indian-law database, and citations, legal facts and answers are not verified. Do not rely on output without independent review. Consult the relevant model licences before deployment. Hardware compatibility and output quality vary. Actual model inference has not been verified on a WebGPU-capable device in this environment.
