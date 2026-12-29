/**
 * The type of error that indicates a failed attribute validation.
 */
export class ValidationError extends Error {

    /**
     * If this error wraps an exception of another type, it is
     * available in this property.
     */
    public readonly cause?: Error;

    /**
     * Creates a validation error.
     *
     * @param message - The error message
     * @param cause - The wrapped exception of another type, if any
     */
    constructor(message: string, cause?: Error) {
        super(message);
        this.name = 'ValidationError';
        this.cause = cause;
    }
}
