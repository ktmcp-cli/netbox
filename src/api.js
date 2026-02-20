import axios from 'axios';
import { loadConfig } from './config.js';

export async function listDevices(options = {}) {
  const config = loadConfig();

  if (!config.apiKey) {
    throw new Error('API key not configured. Run: netbox configure');
  }

  const url = `${config.baseUrl}/dcim/devices/`;

  try {
    const response = await axios.get(url, {
      headers: {
        'Authorization': `Token ${config.apiKey}`,
        'Content-Type': 'application/json'
      },
      params: {
        limit: options.limit || 10,
        offset: options.offset || 0
      }
    });

    return response.data;
  } catch (error) {
    if (error.response) {
      throw new Error(`API Error (${error.response.status}): ${error.response.data.detail || error.response.statusText}`);
    }
    throw error;
  }
}

export async function getDevice(deviceId) {
  const config = loadConfig();

  if (!config.apiKey) {
    throw new Error('API key not configured. Run: netbox configure');
  }

  const url = `${config.baseUrl}/dcim/devices/${deviceId}/`;

  try {
    const response = await axios.get(url, {
      headers: {
        'Authorization': `Token ${config.apiKey}`,
        'Content-Type': 'application/json'
      }
    });

    return response.data;
  } catch (error) {
    if (error.response) {
      throw new Error(`API Error (${error.response.status}): ${error.response.data.detail || error.response.statusText}`);
    }
    throw error;
  }
}

export async function listSites(options = {}) {
  const config = loadConfig();

  if (!config.apiKey) {
    throw new Error('API key not configured. Run: netbox configure');
  }

  const url = `${config.baseUrl}/dcim/sites/`;

  try {
    const response = await axios.get(url, {
      headers: {
        'Authorization': `Token ${config.apiKey}`,
        'Content-Type': 'application/json'
      },
      params: {
        limit: options.limit || 10,
        offset: options.offset || 0
      }
    });

    return response.data;
  } catch (error) {
    if (error.response) {
      throw new Error(`API Error (${error.response.status}): ${error.response.data.detail || error.response.statusText}`);
    }
    throw error;
  }
}

export async function getSite(siteId) {
  const config = loadConfig();

  if (!config.apiKey) {
    throw new Error('API key not configured. Run: netbox configure');
  }

  const url = `${config.baseUrl}/dcim/sites/${siteId}/`;

  try {
    const response = await axios.get(url, {
      headers: {
        'Authorization': `Token ${config.apiKey}`,
        'Content-Type': 'application/json'
      }
    });

    return response.data;
  } catch (error) {
    if (error.response) {
      throw new Error(`API Error (${error.response.status}): ${error.response.data.detail || error.response.statusText}`);
    }
    throw error;
  }
}
