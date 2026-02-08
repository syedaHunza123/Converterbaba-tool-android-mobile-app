/**
 * API Client for File Converter Backend
 * Handles authentication and file conversions
 */

const API_BASE_URL = 'https://fileconvetor-41d13bc50874.herokuapp.com';

export interface AuthToken {
  access_token: string;
  token_type: string;
}

export interface ConversionResponse {
  success: boolean;
  message?: string;
  file_url?: string;
  file_name?: string;
  error?: string;
}

class APIClient {
  private token: string | null = null;
  private tokenType: string = 'bearer';

  /**
   * Set authentication token
   */
  setToken(token: string, tokenType: string = 'bearer') {
    this.token = token;
    this.tokenType = tokenType;
  }

  /**
   * Get authorization header
   */
  private getAuthHeader(): Record<string, string> {
    if (!this.token) {
      return {};
    }
    return {
      Authorization: `${this.tokenType} ${this.token}`,
    };
  }

  /**
   * Sign up a new user
   */
  async signup(email: string, password: string): Promise<{ success: boolean; message?: string }> {
    try {
      const response = await fetch(`${API_BASE_URL}/signup`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        return {
          success: false,
          message: data.detail || 'Signup failed',
        };
      }

      return {
        success: true,
        message: data.message || 'Signup successful',
      };
    } catch (error) {
      return {
        success: false,
        message: error instanceof Error ? error.message : 'Network error',
      };
    }
  }

  /**
   * Login user
   */
  async login(email: string, password: string): Promise<{ success: boolean; token?: string; message?: string }> {
    try {
      const response = await fetch(`${API_BASE_URL}/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        return {
          success: false,
          message: data.detail || 'Login failed',
        };
      }

      this.setToken(data.access_token, data.token_type);

      return {
        success: true,
        token: data.access_token,
      };
    } catch (error) {
      return {
        success: false,
        message: error instanceof Error ? error.message : 'Network error',
      };
    }
  }

  /**
   * Get current user info
   */
  async getCurrentUser(): Promise<{ success: boolean; user?: any; message?: string }> {
    try {
      const response = await fetch(`${API_BASE_URL}/me`, {
        method: 'GET',
        headers: {
          ...this.getAuthHeader(),
        },
      });

      const data = await response.json();

      if (!response.ok) {
        return {
          success: false,
          message: data.detail || 'Failed to get user info',
        };
      }

      return {
        success: true,
        user: data,
      };
    } catch (error) {
      return {
        success: false,
        message: error instanceof Error ? error.message : 'Network error',
      };
    }
  }

  /**
   * Convert file using the backend API
   */
  async convertFile(
    toolId: string,
    file: File,
    options?: Record<string, any>
  ): Promise<ConversionResponse> {
    try {
      // Map tool IDs to API endpoints
      const endpointMap: Record<string, string> = {
        'txt-to-pdf': '/convert/txt-to-pdf',
        'pdf-to-txt': '/convert/pdf-to-txt',
        'docx-to-pdf': '/convert/docx-to-pdf',
        'pdf-to-docx': '/convert/pdf-to-docx',
        'jpg-to-pdf': '/convert/jpg-to-pdf',
        'pdf-to-jpg': '/convert/pdf-to-jpg',
        'pdf-to-png': '/convert/pdf-to-png',
        'png-to-pdf': '/convert/png-to-pdf',
        'png-to-jpg': '/convert/png-to-jpg',
        'jpg-to-png': '/convert/jpg-to-png',
        'csv-to-excel': '/convert/csv-to-excel',
        'excel-to-csv': '/convert/excel-to-csv',
        'pdf-to-csv': '/convert/pdf-to-csv',
        'xml-to-json': '/convert/xml-to-json',
        'json-to-xml': '/convert/json-to-xml',
        'html-to-pdf': '/convert/html-to-pdf',
        'pdf-compress': '/convert/pdf-compress',
        'pdf-protect': '/convert/pdf-protect',
        'pdf-unlock': '/convert/pdf-unlock',
        'mp4-to-gif': '/convert/mp4-to-gif',
        'mp3-to-wav': '/convert/mp3-to-wav',
        'wav-to-mp3': '/convert/wav-to-mp3',
        'video-to-audio': '/convert/video-to-audio',
      };

      const endpoint = endpointMap[toolId];
      if (!endpoint) {
        return {
          success: false,
          error: `Unknown conversion tool: ${toolId}`,
        };
      }

      // Create FormData for file upload
      const formData = new FormData();
      // Append file with explicit filename
      formData.append('file', file, file.name);

      // Add options if provided
      if (options?.password) {
        formData.append('password', options.password);
      }

      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        method: 'POST',
        headers: {
          ...this.getAuthHeader(),
        },
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        return {
          success: false,
          error: errorData.detail || `Conversion failed with status ${response.status}`,
        };
      }

      // Check if response is a file (blob) or JSON
      const contentType = response.headers.get('content-type');

      if (contentType && contentType.includes('application/json')) {
        const data = await response.json();
        return {
          success: true,
          file_url: data.file_url,
          file_name: data.file_name,
          message: data.message,
        };
      } else {
        // Response is a file blob
        const blob = await response.blob();
        const fileName = this.extractFileName(response.headers.get('content-disposition') || '');

        return {
          success: true,
          file_url: URL.createObjectURL(blob),
          file_name: fileName || file.name,
        };
      }
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Network error during conversion',
      };
    }
  }

  /**
   * Extract filename from content-disposition header
   */
  private extractFileName(contentDisposition: string): string | null {
    const match = contentDisposition.match(/filename="?([^"]+)"?/);
    return match ? match[1] : null;
  }

  /**
   * Download file from URL
   */
  async downloadFile(fileUrl: string, fileName: string): Promise<{ success: boolean; message?: string }> {
    try {
      // For web, we can use a simple download
      if (typeof window !== 'undefined') {
        const link = document.createElement('a');
        link.href = fileUrl;
        link.download = fileName;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        return { success: true };
      }

      // For mobile, we would use expo-sharing or expo-file-system
      // This is a placeholder for mobile implementation
      return {
        success: true,
        message: 'File download initiated',
      };
    } catch (error) {
      return {
        success: false,
        message: error instanceof Error ? error.message : 'Download failed',
      };
    }
  }

  /**
   * Health check
   */
  async healthCheck(): Promise<{ success: boolean; message?: string }> {
    try {
      const response = await fetch(`${API_BASE_URL}/health`, {
        method: 'GET',
      });

      const data = await response.json();

      if (!response.ok) {
        return {
          success: false,
          message: 'API is not healthy',
        };
      }

      return {
        success: true,
        message: data.message || 'API is healthy',
      };
    } catch (error) {
      return {
        success: false,
        message: error instanceof Error ? error.message : 'Network error',
      };
    }
  }
}

// Export singleton instance
export const apiClient = new APIClient();
