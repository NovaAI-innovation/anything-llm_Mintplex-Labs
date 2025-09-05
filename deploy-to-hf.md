# 🚀 Deploy AnythingLLM to Hugging Face Spaces

## 📋 Pre-Deployment Checklist

✅ Docker build successful (394MB image)  
✅ Container runs locally and is healthy  
✅ Environment variables configured  
✅ Repository committed to git  

## 🎯 Step-by-Step Deployment

### Step 1: Push to GitHub (if not already done)

```bash
# Add remote repository (replace with your GitHub repo)
git remote add origin https://github.com/YOUR_USERNAME/anythingllm-deployment.git

# Push all commits
git push -u origin master
```

### Step 2: Create Hugging Face Space

1. **Go to Hugging Face Spaces**: https://huggingface.co/new-space

2. **Configure your Space**:
   - **Owner**: Your HF username or organization
   - **Space name**: `anythingllm-deployment` (or your preferred name)
   - **License**: MIT
   - **Visibility**: Public (or Private if you prefer)
   - **Space SDK**: **Docker** ⚠️ **IMPORTANT: Select Docker!**

3. **Connect Repository**:
   - Choose "Import from existing repository"
   - Enter your GitHub repository URL
   - Branch: `master`

### Step 3: Configure Environment Secrets

In your Space settings, add these **Secrets** (not regular variables):

#### Required Secrets:
```bash
JWT_SECRET=my-super-secret-jwt-key-change-this-to-something-secure
```

#### Recommended Secrets:
```bash
SERVER_PORT=7860
DISABLE_TELEMETRY=true
LOG_LEVEL=info
STORAGE_DIR=/app/server/storage
VECTOR_DB_DIR=/app/server/storage/vector-cache
```

#### Optional API Keys (add as needed):
```bash
# OpenAI
OPENAI_API_KEY=sk-your-openai-key-here
OPENAI_MODEL_PREF=gpt-4

# Anthropic
ANTHROPIC_API_KEY=sk-ant-your-anthropic-key-here
ANTHROPIC_MODEL_PREF=claude-3-sonnet-20240229

# Other providers...
```

### Step 4: Enable Persistent Storage (Optional but Recommended)

1. Go to your Space settings
2. Under "Storage", select a storage size:
   - **Small** (20GB) - Recommended for testing
   - **Medium** (150GB) - Good for production
   - **Large** (1TB) - For heavy usage

### Step 5: Deploy!

1. **Commit and Push** (if you made any changes):
   ```bash
   git add .
   git commit -m "feat: ready for Hugging Face Spaces deployment"
   git push origin master
   ```

2. **Trigger Build**: Your Space will automatically start building once you push or connect the repository.

3. **Monitor Build**: Watch the build logs in your Space to ensure everything compiles correctly.

## 🔍 Troubleshooting

### Common Issues:

#### 1. Build Fails - User Permissions
**Error**: `addgroup: gid '1000' in use`  
**Solution**: ✅ Already fixed in our Dockerfile!

#### 2. Container Exits Immediately
**Error**: Container starts but exits  
**Solution**: Ensure `JWT_SECRET` is set as a secret

#### 3. Port Issues
**Error**: Application not accessible  
**Solution**: Ensure `SERVER_PORT=7860` and `app_port: 7860` in README.md

#### 4. Storage Issues
**Error**: Data not persisting  
**Solution**: Enable persistent storage in Space settings

### Build Log Monitoring:

Watch for these success indicators:
```
✅ [production 7/7] RUN mkdir -p /app/storage /app/vector-cache
✅ => exporting to image
✅ => naming to registry.hf.space/...
```

## 🎉 Post-Deployment

### 1. Access Your Space
Your AnythingLLM will be available at:
```
https://YOUR_USERNAME-SPACE_NAME.hf.space
```

### 2. First Setup
1. Open your Space URL
2. Create your admin account
3. Configure your LLM providers
4. Start using AnythingLLM!

### 3. Monitor Usage
- Check Space analytics in HF dashboard
- Monitor logs for any issues
- Scale hardware if needed (CPU → GPU)

## 🔧 Advanced Configuration

### Hardware Upgrades
If you need more power:
1. Go to Space settings
2. Select hardware: `cpu-upgrade`, `t4-small`, `t4-medium`, etc.
3. Restart Space

### Custom Domain (Pro Feature)
1. Go to Space settings
2. Add your custom domain
3. Update DNS records

### Backup Strategy
1. Enable persistent storage
2. Regular data exports
3. Keep environment secrets backed up securely

## 🚀 Production Tips

1. **Security**: Use strong JWT_SECRET and API keys
2. **Monitoring**: Enable logging and check regularly
3. **Updates**: Keep the Docker image updated
4. **Scaling**: Monitor usage and upgrade hardware as needed
5. **Backup**: Regular backups of your data and configurations

## 📞 Support

If you encounter issues:
1. Check build logs in your HF Space
2. Review environment secrets configuration
3. Verify GitHub repository is accessible
4. Check our troubleshooting guide

---

## ✅ Ready to Deploy?

Your repository is **100% ready** for Hugging Face Spaces! 

Follow the steps above and you'll have AnythingLLM running on HF Spaces in minutes! 🚀
